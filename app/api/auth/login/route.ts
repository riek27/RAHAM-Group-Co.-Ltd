// app/api/auth/login/route.ts
import { NextResponse } from 'next/server';
import {
  SESSION_COOKIE,
  SESSION_TTL,
  createSessionToken,
  verifyCredentials,
  getClientIp,
  checkLock,
  registerFailure,
  clearFailures,
} from '../../../../lib/auth';

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

function json(body: unknown, status: number): NextResponse {
  const res = NextResponse.json(body, { status });
  res.headers.set('Cache-Control', 'no-store');
  return res;
}

export async function POST(req: Request) {
  let body: { username?: unknown; password?: unknown; remember?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Malformed request body.' }, 400);
  }

  const username = typeof body.username === 'string' ? body.username.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const remember = body.remember === true;

  if (!username || !password) {
    return json({ error: 'Username and password are required.' }, 400);
  }

  const ip = getClientIp(req);
  const lock = checkLock(ip);
  if (lock.locked) {
    return json(
      {
        error: 'Too many failed attempts. This device is temporarily locked.',
        retryAfter: lock.retryAfter,
      },
      429
    );
  }

  const ok = await verifyCredentials(username, password);

  if (!ok) {
    await wait(320); // slow down brute force / timing probes
    const f = registerFailure(ip);
    if (f.locked) {
      return json(
        {
          error: 'Too many failed attempts. This device is temporarily locked.',
          retryAfter: f.retryAfter,
        },
        429
      );
    }
    return json(
      { error: 'Invalid username or password.', attemptsLeft: f.attemptsLeft },
      401
    );
  }

  clearFailures(ip);
  const ttl = remember ? SESSION_TTL.long : SESSION_TTL.short;
  const { token, payload } = await createSessionToken(username, ttl);

  const res = json(
    {
      ok: true,
      user: { username: payload.u, name: payload.n, role: payload.r },
      expiresAt: payload.exp * 1000,
    },
    200
  );

  res.cookies.set({
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: ttl,
  });

  return res;
}