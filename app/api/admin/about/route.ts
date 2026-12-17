import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getAboutContent, saveAboutContent } from '@/lib/about';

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
    return json({ content: await getAboutContent() }, 200);
  } catch (error: any) {
    console.error('[API] GET /admin/about failed:', error?.message || error);
    return json({ error: 'Could not read the About content from the database.' }, 500);
  }
}

export async function PUT(req: Request) {
  if (!(await guard())) return json({ error: 'Your session expired. Please sign in again.' }, 401);

  let body: unknown;
  try { body = await req.json(); } catch { return json({ error: 'Malformed JSON payload.' }, 400); }
  if (!body || typeof body !== 'object') return json({ error: 'Expected a content object.' }, 400);

  try {
    const content = await saveAboutContent(body);
    return json({ ok: true, content }, 200);
  } catch (error: any) {
    console.error('[API] PUT /admin/about failed:', error?.message || error);
    return json({ error: error?.message || 'Failed to save About content to the database.' }, 500);
  }
}