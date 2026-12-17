import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { getSiteSettings, saveSiteSettings } from '@/lib/settings';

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
    const content = await getSiteSettings();
    return json({ content }, 200);
  } catch (error: any) {
    console.error('[API] GET /admin/settings failed:', error?.message || error);
    return json({ error: 'Could not read the site settings from the database.' }, 500);
  }
}

export async function PUT(req: Request) {
  if (!(await guard())) return json({ error: 'Your session expired. Please sign in again.' }, 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Malformed JSON payload.' }, 400);
  }
  
  if (!body || typeof body !== 'object') {
    return json({ error: 'Expected a content object.' }, 400);
  }

  try {
    const content = await saveSiteSettings(body);
    return json({ ok: true, content }, 200);
  } catch (error: any) {
    // 1. Log the REAL error to Vercel Runtime Logs / Local Terminal
    console.error('[API] PUT /admin/settings failed:', error?.message || error);
    
    // 2. Return the actual database error message so you can see what's wrong
    return json({ 
      error: error?.message || 'Failed to save settings to the database.' 
    }, 500);
  }
}