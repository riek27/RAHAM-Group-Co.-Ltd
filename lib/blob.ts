// lib/blob.ts
import { put, del, list } from '@vercel/blob';

export function blobEnabled(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
export const MAX_FILE_BYTES = 50 * 1024 * 1024;

export const IMAGE_TYPES = [
  'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif', 'image/svg+xml',
];

export const DOC_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'text/csv', 'text/plain', 'application/zip', 'video/mp4',
];

export const ALL_TYPES = [...IMAGE_TYPES, ...DOC_TYPES];

const EXT_TYPES: Record<string, string> = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp',
  gif: 'image/gif', avif: 'image/avif', svg: 'image/svg+xml',
  pdf: 'application/pdf', doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  csv: 'text/csv', txt: 'text/plain', zip: 'application/zip', mp4: 'video/mp4',
};

export function extOf(name: string): string {
  const i = name.lastIndexOf('.');
  return i < 0 ? '' : name.slice(i + 1).toLowerCase();
}

export function typeOf(file: { name: string; type?: string }): string {
  return file.type && file.type.length > 0 ? file.type : EXT_TYPES[extOf(file.name)] || '';
}

export function kindOf(typeOrName: string): 'image' | 'file' {
  if (typeOrName.startsWith('image/')) return 'image';
  const t = EXT_TYPES[extOf(typeOrName)];
  return t && t.startsWith('image/') ? 'image' : 'file';
}

export function safeName(name: string): string {
  const cleaned = name
    .normalize('NFKD')
    .replace(/[^\w.\-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-.]+|[-.]+$/g, '')
    .toLowerCase();
  return cleaned.slice(-70) || 'file';
}

export function folderFor(kind: 'image' | 'file'): string {
  return kind === 'image' ? 'raham/images' : 'raham/documents';
}

export function validateFile(file: { name: string; size: number; type?: string }): string | null {
  if (file.size === 0) return 'That file is empty.';
  const type = typeOf(file);
  if (!type || !ALL_TYPES.includes(type)) {
    return `“.${extOf(file.name) || '?'}” files are not supported. Use an image, PDF, Office document, CSV, TXT, ZIP or MP4.`;
  }
  const limit = kindOf(type) === 'image' ? MAX_IMAGE_BYTES : MAX_FILE_BYTES;
  if (file.size > limit) {
    return `File is larger than ${Math.round(limit / (1024 * 1024))} MB.`;
  }
  return null;
}

export async function putFile(file: File) {
  const kind = kindOf(typeOf(file));
  return put(`${folderFor(kind)}/${Date.now()}-${safeName(file.name)}`, file, {
    access: 'public',
    addRandomSuffix: true,
    contentType: typeOf(file) || undefined,
    cacheControlMaxAge: 31536000,
  });
}

export async function listMedia(opts: { kind: 'image' | 'file' | 'all'; cursor?: string; limit?: number }) {
  const prefix = opts.kind === 'all' ? 'raham/' : `${folderFor(opts.kind)}/`;
  return list({ prefix, limit: opts.limit ?? 60, cursor: opts.cursor });
}

export async function deleteBlobs(urls: string[]) {
  if (!urls.length) return;
  await del(urls);
}

export function errorMessage(e: unknown): string {
  if (e instanceof Error && e.message) return e.message;
  return 'Upload failed. Please try again.';
}