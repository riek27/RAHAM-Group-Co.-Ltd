// lib/credentials.ts
// ─────────────────────────────────────────────────────────────────────────────
// Password override store. Wire it into lib/auth.ts in ONE place — wherever the
// submitted password is currently compared against process.env.ADMIN_PASSWORD
// (or the built-in default), replace that comparison with:
//
//   import { verifyAdminPassword } from '@/lib/credentials';
//   const passwordOk = await verifyAdminPassword(submittedPassword);
//
// Resolution order: dashboard override (.data/credentials.json, scrypt-hashed)
// → ADMIN_PASSWORD env → FALLBACK_ADMIN_PASSWORD below. Set the fallback to the
// same built-in default lib/auth.ts uses today so existing logins keep working.
// ─────────────────────────────────────────────────────────────────────────────
import { randomBytes, scrypt, timingSafeEqual } from 'crypto';
import { promisify } from 'util';
import { mkdir, readFile, writeFile, rename } from 'fs/promises';
import path from 'path';

const scryptAsync = promisify(scrypt) as (password: string, salt: string, keylen: number) => Promise<Buffer>;

const FALLBACK_ADMIN_PASSWORD = 'ChangeMe123!'; // ← match lib/auth.ts built-in default

const DATA_DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DATA_DIR, 'credentials.json');
const KEYLEN = 64;

type Stored = { salt: string; hash: string; updatedAt: string };

async function readStored(): Promise<Stored | null> {
  try {
    const raw = await readFile(FILE, 'utf8');
    const p = JSON.parse(raw) as Partial<Stored>;
    if (typeof p.salt === 'string' && typeof p.hash === 'string') return p as Stored;
    return null;
  } catch {
    return null;
  }
}

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

export async function verifyAdminPassword(candidate: string): Promise<boolean> {
  if (typeof candidate !== 'string' || candidate.length === 0) return false;
  const stored = await readStored();
  if (stored) {
    const derived = await scryptAsync(candidate, stored.salt, KEYLEN);
    const expected = Buffer.from(stored.hash, 'hex');
    return derived.length === expected.length && timingSafeEqual(derived, expected);
  }
  const env = process.env.ADMIN_PASSWORD;
  return safeEqual(candidate, env && env.length > 0 ? env : FALLBACK_ADMIN_PASSWORD);
}

export async function getCredentialSource(): Promise<string> {
  if (await readStored()) return 'Dashboard override (scrypt-hashed, .data/credentials.json)';
  if (process.env.ADMIN_PASSWORD) return 'Environment (.env.local)';
  return 'Built-in default';
}

export async function getPasswordUpdatedAt(): Promise<string | null> {
  const s = await readStored();
  return s?.updatedAt ?? null;
}

export function validateNewPassword(pw: string): string | null {
  if (pw.length < 10) return 'New password must be at least 10 characters.';
  if (!/[a-z]/.test(pw) || !/[A-Z]/.test(pw)) return 'Include both lowercase and uppercase letters.';
  if (!/\d/.test(pw)) return 'Include at least one number.';
  if (pw.length > 128) return 'Password is too long (max 128 characters).';
  return null;
}

export async function setAdminPassword(newPassword: string): Promise<void> {
  const salt = randomBytes(16).toString('hex');
  const derived = await scryptAsync(newPassword, salt, KEYLEN);
  const stored: Stored = { salt, hash: derived.toString('hex'), updatedAt: new Date().toISOString() };
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await writeFile(tmp, JSON.stringify(stored, null, 2), 'utf8');
  await rename(tmp, FILE);
}