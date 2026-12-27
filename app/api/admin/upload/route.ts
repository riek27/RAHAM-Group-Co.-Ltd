// app/api/admin/upload/route.ts
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import {
  ALL_TYPES,
  IMAGE_TYPES,
  MAX_FILE_BYTES,
  MAX_IMAGE_BYTES,
  blobEnabled,
  errorMessage,
  kindOf,
  putFile,
  validateFile,
} from '@/lib/blob';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function getSession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return token ? verifySessionToken(token) : null;
}

function json(body: unknown, status: number) {
  const res = NextResponse.json(body, { status });
  res.headers.set('Cache-Control', 'no-store');
  return res;
}

/* Safely decide whether this upload is an image or a generic document. */
function parseKind(pathname: string, clientPayload: string | null): 'image' | 'file' {
  if (clientPayload) {
    try {
      const parsed = JSON.parse(clientPayload) as { kind?: string };
      if (parsed?.kind === 'image' || parsed?.kind === 'file') {
        return parsed.kind;
      }
    } catch {
      /* fall through to path-based detection */
    }
  }
  return kindOf(pathname) === 'image' ? 'image' : 'file';
}

export async function POST(req: Request) {
  /* 1) Require an admin session before anything else */
  const user = await getSession();
  if (!user) {
    return json({ error: 'Your session expired. Please sign in again.' }, 401);
  }

  /* 2) Blob must be configured */
  if (!blobEnabled()) {
    return json(
      { error: 'Blob storage is not configured. Add BLOB_READ_WRITE_TOKEN to your environment and restart.' },
      503
    );
  }

  const contentType = req.headers.get('content-type') || '';

  /* ── Mode A — direct multipart upload (fallback path; real progress) ── */
  if (contentType.includes('multipart/form-data')) {
    let form: FormData;
    try {
      form = await req.formData();
    } catch {
      return json({ error: 'Expected multipart form data.' }, 400);
    }

    const file = form.get('file');
    if (!(file instanceof File)) {
      return json({ error: 'No file was provided.' }, 400);
    }

    const problem = validateFile(file);
    if (problem) return json({ error: problem }, 400);

    try {
      const blob = await putFile(file);
      if (!blob?.url) {
        return json({ error: 'Blob storage did not return a URL.' }, 502);
      }
      return json(
        {
          url: blob.url,
          pathname: blob.pathname,
          name: file.name,
          size: file.size,
          contentType: blob.contentType,
        },
        200
      );
    } catch (e) {
      return json({ error: errorMessage(e) }, 502);
    }
  }

  /* ── Mode B — client upload handshake (browser uploads straight to Blob) ── */
  let body: HandleUploadBody;
  try {
    body = (await req.json()) as HandleUploadBody;
  } catch {
    return json({ error: 'Malformed upload request.' }, 400);
  }

  try {
    const result = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        /* Re-verify the session before issuing any token */
        const who = await getSession();
        if (!who) {
          throw new Error('Your session expired. Please sign in again.');
        }

        const kind = parseKind(pathname, clientPayload);

        return {
          allowedContentTypes: kind === 'image' ? IMAGE_TYPES : ALL_TYPES,
          maximumSizeInBytes: kind === 'image' ? MAX_IMAGE_BYTES : MAX_FILE_BYTES,
          addRandomSuffix: true,
          allowOverwrite: false,
          cacheControlMaxAge: 31536000,
          tokenPayload: JSON.stringify({ user: who.u, kind, pathname }),
        };
      },
      onUploadCompleted: async ({ blob }) => {
        console.info('[blob] stored', blob.pathname);
      },
    });

    const res = NextResponse.json(result);
    res.headers.set('Cache-Control', 'no-store');
    return res;
  } catch (e) {
    return json({ error: errorMessage(e) }, 400);
  }
}