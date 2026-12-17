// app/api/admin/account/route.ts
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { verifyAdminPassword, validateNewPassword, setAdminPassword } from '@/lib/credentials';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const attempts = new Map<string, { n: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function throttled(key: string): boolean {
  const now = Date.now();
  const a = attempts.get(key);
  if (!a || now > a.resetAt) { attempts.set(key, { n: 0, resetAt: now + WINDOW_MS }); return false; }
  return a.n >= MAX_ATTEMPTS;
}
function record(key: string) {
  const a = attempts.get(key);
  if (a) a.n += 1;
}

function json(body: unknown, status: number) {
  const res = NextResponse.json(body, { status });
  res.headers.set('Cache-Control', 'no-store');
  return res;
}

export async function POST(req: Request) {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) return json({ error: 'Your session expired. Please sign in again.' }, 401);

  const key = session.u || 'admin';
  if (throttled(key)) return json({ error: 'Too many attempts. Try again in a few minutes.' }, 429);

  let body: { currentPassword?: unknown; newPassword?: unknown; confirmPassword?: unknown };
  try { body = await req.json(); } catch { return json({ error: 'Malformed JSON payload.' }, 400); }

  const current = typeof body.currentPassword === 'string' ? body.currentPassword : '';
  const next = typeof body.newPassword === 'string' ? body.newPassword : '';
  const confirm = typeof body.confirmPassword === 'string' ? body.confirmPassword : '';

  if (!current || !next || !confirm) return json({ error: 'All three password fields are required.' }, 400);
  if (next !== confirm) return json({ error: 'New password and confirmation do not match.' }, 400);
  const weak = validateNewPassword(next);
  if (weak) return json({ error: weak }, 400);
  if (next === current) return json({ error: 'New password must be different from the current one.' }, 400);

  record(key);
  const ok = await verifyAdminPassword(current);
  if (!ok) return json({ error: 'Current password is incorrect.' }, 403);

  try {
    await setAdminPassword(next);
    attempts.delete(key);
    return json({ ok: true, message: 'Password updated. Use it on your next sign-in.' }, 200);
  } catch {
    return json({ error: 'Could not write the new credential to disk.' }, 500);
  }
}