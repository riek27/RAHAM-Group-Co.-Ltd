// lib/auth.ts
// Raham Group — session engine. Edge-safe (Web Crypto only, no Node imports),
// so the same file works in middleware, route handlers and server pages.

export const SESSION_COOKIE = 'rg_admin_session';

const DEFAULT_USERNAME = 'raham2024';
const DEFAULT_PASSWORD = 'Ayiikos2022#';
const FALLBACK_SECRET =
  'rg-live-9d41f7c2e8a64b05d3179fc6a2e84b10cf58d0a37be24f6918dac05e7b3f2861';

export const SESSION_TTL = {
  short: 60 * 60 * 8,        // 8 hours
  long: 60 * 60 * 24 * 7,    // 7 days ("keep me signed in")
};

export const MAX_LOGIN_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // failures counted within 15 minutes
const BLOCK_MS = 60 * 1000;       // 60-second lock after 5 failures

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function getSecret(): string {
  return process.env.AUTH_SECRET || FALLBACK_SECRET;
}

function getCredentials(): { username: string; password: string } {
  return {
    username: process.env.ADMIN_USERNAME || DEFAULT_USERNAME,
    password: process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD,
  };
}

/* ---------- base64url helpers ---------- */

function bytesToB64url(bytes: Uint8Array): string {
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64urlToBytes(s: string): Uint8Array {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/* ---------- HMAC (SHA-256) ---------- */

let keyPromise: Promise<CryptoKey> | null = null;
let keySecret = '';

function getKey(): Promise<CryptoKey> {
  const secret = getSecret();
  if (!keyPromise || keySecret !== secret) {
    keySecret = secret;
    keyPromise = crypto.subtle.importKey(
      'raw',
      encoder.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
  }
  return keyPromise;
}

async function hmac(data: string): Promise<string> {
  const key = await getKey();
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  return bytesToB64url(new Uint8Array(sig));
}

async function digest(s: string): Promise<Uint8Array> {
  const d = await crypto.subtle.digest('SHA-256', encoder.encode(s));
  return new Uint8Array(d);
}

function equalBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

/* ---------- credential check (constant-time via hashed comparison) ---------- */

export async function verifyCredentials(
  username: string,
  password: string
): Promise<boolean> {
  const expected = getCredentials();
  const [u1, u2, p1, p2] = await Promise.all([
    digest(username),
    digest(expected.username),
    digest(password),
    digest(expected.password),
  ]);
  const okUser = equalBytes(u1, u2);
  const okPass = equalBytes(p1, p2);
  return okUser && okPass;
}

/* ---------- session tokens ---------- */

export type SessionPayload = {
  u: string; // username
  n: string; // display name
  r: string; // role
  iat: number;
  exp: number;
};

export async function createSessionToken(
  username: string,
  ttlSeconds: number
): Promise<{ token: string; payload: SessionPayload }> {
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    u: username,
    n: 'Administrator',
    r: 'superadmin',
    iat: now,
    exp: now + ttlSeconds,
  };
  const p = bytesToB64url(encoder.encode(JSON.stringify(payload)));
  const sig = await hmac(p);
  return { token: `${p}.${sig}`, payload };
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [p, sig] = parts;
    if (!p || !sig) return null;

    const expected = await hmac(p);
    if (expected.length !== sig.length) return null;
    let diff = 0;
    for (let i = 0; i < sig.length; i++) {
      diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i);
    }
    if (diff !== 0) return null;

    const payload = JSON.parse(decoder.decode(b64urlToBytes(p))) as SessionPayload;
    if (
      typeof payload.u !== 'string' ||
      typeof payload.exp !== 'number' ||
      payload.exp * 1000 < Date.now()
    ) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

/* ---------- rate limiting (per IP, in memory) ---------- */

type Attempt = { count: number; first: number; blockedUntil: number };
const attempts = new Map<string, Attempt>();

export function getClientIp(req: Request): string {
  const xf = req.headers.get('x-forwarded-for');
  if (xf) return xf.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'local';
}

export function checkLock(ip: string): { locked: boolean; retryAfter: number } {
  const a = attempts.get(ip);
  if (!a) return { locked: false, retryAfter: 0 };
  const now = Date.now();
  if (a.blockedUntil > now) {
    return { locked: true, retryAfter: Math.ceil((a.blockedUntil - now) / 1000) };
  }
  return { locked: false, retryAfter: 0 };
}

export function registerFailure(ip: string): {
  attemptsLeft: number;
  locked: boolean;
  retryAfter: number;
} {
  const now = Date.now();
  if (attempts.size > 10000) attempts.clear();

  let a = attempts.get(ip);
  if (!a || now - a.first > WINDOW_MS) {
    a = { count: 0, first: now, blockedUntil: 0 };
    attempts.set(ip, a);
  }
  a.count++;

  if (a.count >= MAX_LOGIN_ATTEMPTS) {
    a.blockedUntil = now + BLOCK_MS;
    a.count = 0;
    a.first = now;
    return { attemptsLeft: 0, locked: true, retryAfter: BLOCK_MS / 1000 };
  }
  return { attemptsLeft: MAX_LOGIN_ATTEMPTS - a.count, locked: false, retryAfter: 0 };
}

export function clearFailures(ip: string): void {
  attempts.delete(ip);
}