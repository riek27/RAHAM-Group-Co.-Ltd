// app/api/admin/media/route.ts
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { blobEnabled, deleteBlobs, errorMessage, extOf, kindOf, listMedia } from '@/lib/blob';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function session() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return token ? verifySessionToken(token) : null;
}

function json(body: unknown, status: number) {
  const res = NextResponse.json(body, { status });
  res.headers.set('Cache-Control', 'no-store');
  return res;
}

export async function GET(req: Request) {
  if (!(await session())) return json({ error: 'Unauthorized.' }, 401);
  if (!blobEnabled()) return json({ enabled: false, items: [], cursor: null, hasMore: false }, 200);

  const url = new URL(req.url);
  const rawKind = url.searchParams.get('kind');
  const kind = rawKind === 'image' || rawKind === 'file' ? rawKind : 'all';
  const q = (url.searchParams.get('q') || '').trim().toLowerCase();
  const cursor = url.searchParams.get('cursor') || undefined;

  try {
    const page = await listMedia({ kind, cursor, limit: 60 });
    const items = page.blobs
      .map((b) => ({
        url: b.url,
        pathname: b.pathname,
        name: decodeURIComponent(b.pathname.split('/').pop() || b.pathname),
        size: b.size,
        uploadedAt: new Date(b.uploadedAt).toISOString(),
        kind: kindOf(b.pathname),
        ext: extOf(b.pathname),
      }))
      .filter((i) => (q ? i.name.toLowerCase().includes(q) : true));

    return json({ enabled: true, items, cursor: page.cursor ?? null, hasMore: Boolean(page.hasMore) }, 200);
  } catch (e) {
    return json({ error: errorMessage(e) }, 502);
  }
}

export async function DELETE(req: Request) {
  if (!(await session())) return json({ error: 'Unauthorized.' }, 401);
  if (!blobEnabled()) return json({ error: 'Blob storage is not configured.' }, 503);

  let body: { urls?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Malformed JSON.' }, 400);
  }

  const urls = Array.isArray(body.urls) ? body.urls.filter((u): u is string => typeof u === 'string') : [];
  if (!urls.length) return json({ error: 'No files selected.' }, 400);

  try {
    await deleteBlobs(urls);
    return json({ ok: true, deleted: urls.length }, 200);
  } catch (e) {
    return json({ error: errorMessage(e) }, 502);
  }
}