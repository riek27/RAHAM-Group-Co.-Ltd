// app/api/admin/news/route.ts
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getNewsContent, saveNewsContent } from '@/lib/news';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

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
  try {
    return json({ content: await getNewsContent() }, 200);
  } catch {
    return json({ error: 'Could not read the news content store.' }, 500);
  }
}

export async function PUT(req: Request) {
  if (!(await guard())) return json({ error: 'Your session expired. Please sign in again.' }, 401);

  let body: unknown;
  try { body = await req.json(); } catch { return json({ error: 'Malformed JSON payload.' }, 400); }
  if (!body || typeof body !== 'object') return json({ error: 'Expected a content object.' }, 400);

  try {
    const content = await saveNewsContent(body);
    return json({ ok: true, content }, 200);
  } catch {
    return json({ error: 'Could not write news content to disk.' }, 500);
  }
}