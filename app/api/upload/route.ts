// app/api/admin/upload/route.ts
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';

export const runtime = 'nodejs';

const MAX_BYTES = 15 * 1024 * 1024; // 15 MB
const ALLOWED = new Set([
  'jpg', 'jpeg', 'png', 'webp', 'gif', 'avif', 'svg',
  'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'csv', 'txt', 'zip', 'mp4',
]);

function json(body: unknown, status: number) {
  const res = NextResponse.json(body, { status });
  res.headers.set('Cache-Control', 'no-store');
  return res;
}

export async function POST(req: Request) {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) return json({ error: 'Unauthorized. Please sign in again.' }, 401);

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ error: 'Expected multipart form data.' }, 400);
  }

  const file = form.get('file');
  if (!(file instanceof File)) return json({ error: 'No file was provided.' }, 400);
  if (file.size === 0) return json({ error: 'The file is empty.' }, 400);
  if (file.size > MAX_BYTES) return json({ error: 'File is larger than 15 MB.' }, 413);

  const safeBase = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-60);
  const ext = path.extname(safeBase).toLowerCase().replace('.', '');
  if (!ALLOWED.has(ext)) {
    return json({ error: `File type ".${ext || '?'}" is not allowed.` }, 415);
  }

  const ym = new Date().toISOString().slice(0, 7);
  const unique = `${Date.now()}-${randomUUID().slice(0, 8)}-${safeBase}`;
  const dir = path.join(process.cwd(), 'public', 'uploads', ym);

  try {
    await mkdir(dir, { recursive: true });
    const buf = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(dir, unique), buf);
  } catch {
    return json({ error: 'Could not store the file on the server.' }, 500);
  }

  return json({ url: `/uploads/${ym}/${unique}`, name: file.name, size: file.size }, 200);
}