// app/api/auth/session/route.ts
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, verifySessionToken } from '../../../../lib/auth';

export async function GET() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;

  const res = NextResponse.json({
    authenticated: !!session,
    user: session
      ? { username: session.u, name: session.n, role: session.r }
      : null,
    expiresAt: session ? session.exp * 1000 : null,
  });
  res.headers.set('Cache-Control', 'no-store');
  return res;
}