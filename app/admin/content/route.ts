// app/api/admin/content/route.ts
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getHomeContent, saveHomeContent } from '@/lib/content';

export const runtime = 'nodejs';

async function guard() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return token ? verifySessionToken(token) : null;
}

function json(body: unknown, status: number) {
  const res = NextResponse.json(body, { status });
  res.headers.set('Cache-Control', 'no-store');
  return res;
}

export async function GET() {
  if (!(await guard())) return json({ error: 'Unauthorized.' }, 401);
  return json({ content: await getHomeContent() }, 200);
}

export async function PUT(req: Request) {
  if (!(await guard())) return json({ error: 'Unauthorized.' }, 401);
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Malformed JSON.' }, 400);
  }
  const content = await saveHomeContent(body);
  return json({ ok: true, content }, 200);
}