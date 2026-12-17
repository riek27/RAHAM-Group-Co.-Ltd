'use client';
// components/admin/ui.tsx
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { upload } from '@vercel/blob/client';
import MediaLibrary from './MediaLibrary';

export type Field = {
  key: string;
  label: string;
  type: 'text' | 'area' | 'image' | 'file' | 'tags' | 'lines' | 'bool' | 'list' | 'images' | 'group';
  hint?: string;
  rows?: number;
  placeholder?: string;
  fields?: Field[];
  newItem?: Record<string, unknown>;
  titleKey?: string;
  itemLabel?: string;
};

const inputCls =
  'w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 placeholder:text-gray-300 outline-none transition focus:border-secondary focus:ring-4 focus:ring-secondary/15 hover:border-gray-300';
const labelCls = 'mb-1.5 block text-[10px] font-extrabold uppercase tracking-widest text-gray-400';

export function FieldShell({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <span className={labelCls}>{label}</span>
      {children}
      {hint && <p className="mt-1.5 text-[11px] leading-relaxed text-gray-400">{hint}</p>}
    </div>
  );
}

export function TextInput({ label, hint, value, onChange, placeholder }: { label: string; hint?: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <FieldShell label={label} hint={hint}>
      <input className={inputCls} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </FieldShell>
  );
}

export function TextArea({ label, hint, value, onChange, rows = 3 }: { label: string; hint?: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <FieldShell label={label} hint={hint}>
      <textarea className={`${inputCls} resize-y leading-relaxed`} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
    </FieldShell>
  );
}

export function TagsInput({ label, value, onChange }: { label: string; value: string[]; onChange: (v: string[]) => void }) {
  const [text, setText] = useState(value.join(', '));
  useEffect(() => setText(value.join(', ')), [value]);
  return (
    <FieldShell label={label} hint="Separate with commas.">
      <input className={inputCls} value={text} onChange={(e) => setText(e.target.value)} onBlur={() => onChange(text.split(',').map((t) => t.trim()).filter(Boolean))} />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {value.map((t, i) => <span key={i} className="rounded-full bg-secondary/10 border border-secondary/25 px-2.5 py-0.5 text-[11px] font-semibold text-goldDeep">{t}</span>)}
      </div>
    </FieldShell>
  );
}

export function LinesInput({ label, value, onChange, rows = 4 }: { label: string; value: string[]; onChange: (v: string[]) => void; rows?: number }) {
  return (
    <FieldShell label={label} hint="One item per line.">
      <textarea className={`${inputCls} resize-y leading-relaxed`} rows={rows} value={value.join('\n')} onChange={(e) => onChange(e.target.value.split('\n'))} />
    </FieldShell>
  );
}

export function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/70 px-3.5 py-3">
      <input type="checkbox" className="peer sr-only" checked={value} onChange={(e) => onChange(e.target.checked)} />
      <span className="relative h-6 w-11 shrink-0 rounded-full bg-gray-300 transition peer-checked:bg-secondary peer-focus-visible:ring-4 peer-focus-visible:ring-secondary/25 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
      <span className="text-sm font-semibold text-gray-700">{label}</span>
    </label>
  );
}

/* ───────── blob upload field ───────── */

const IMAGE_EXT = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'avif', 'svg'];
const FILE_EXT = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'csv', 'txt', 'zip', 'mp4'];
const IMG_ACCEPT = '.jpg,.jpeg,.png,.webp,.gif,.avif,.svg';
const DOC_ACCEPT = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.txt,.zip,.mp4';
const MAX_IMAGE = 15 * 1024 * 1024;
const MAX_FILE = 50 * 1024 * 1024;

function extOf(name: string): string {
  const i = name.lastIndexOf('.');
  return i < 0 ? '' : name.slice(i + 1).toLowerCase();
}
function slug(name: string): string {
  return name.normalize('NFKD').replace(/[^\w.\-]+/g, '-').replace(/-+/g, '-').replace(/^[-.]+|[-.]+$/g, '').toLowerCase().slice(-70) || 'file';
}
function bytes(n: number): string {
  if (!n) return '0 B';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
function docIcon(ext: string): string {
  if (ext === 'pdf') return 'fa-file-pdf';
  if (ext === 'doc' || ext === 'docx') return 'fa-file-word';
  if (ext === 'xls' || ext === 'xlsx' || ext === 'csv') return 'fa-file-excel';
  if (ext === 'ppt' || ext === 'pptx') return 'fa-file-powerpoint';
  if (ext === 'zip') return 'fa-file-archive';
  if (ext === 'mp4') return 'fa-file-video';
  return 'fa-file-alt';
}

export function UploadField({ label, hint, value, onChange, kind }: {
  label: string; hint?: string; value: string; onChange: (v: string) => void; kind: 'image' | 'file';
}) {
  const [state, setState] = useState<'idle' | 'up' | 'done' | 'err'>('idle');
  const [pct, setPct] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const [total, setTotal] = useState(0);
  const [err, setErr] = useState('');
  const [drag, setDrag] = useState(false);
  const [name, setName] = useState('');
  const [copied, setCopied] = useState(false);
  const [library, setLibrary] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const xhrRef = useRef<XMLHttpRequest | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastFileRef = useRef<File | null>(null);
  const cancelledRef = useRef(false);

  useEffect(() => () => {
    cancelledRef.current = true;
    abortRef.current?.abort();
    xhrRef.current?.abort();
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(id);
  }, [copied]);

  function finish(url: string, file: File) {
    setPct(100);
    onChange(url);
    setName(file.name);
    setTotal(file.size);
    setState('done');
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setState('idle'), 2600);
  }

  function fail(message: string) {
    setErr(message);
    setState('err');
  }

  /* fallback: multipart through our own route (still real progress) */
  function viaServer(file: File) {
    const form = new FormData();
    form.append('file', file);
    const xhr = new XMLHttpRequest();
    xhrRef.current = xhr;
    xhr.open('POST', '/api/admin/upload');
    xhr.upload.onprogress = (e) => {
      if (!e.lengthComputable) return;
      setLoaded(e.loaded); setTotal(e.total);
      setPct(Math.min(99, Math.round((e.loaded / e.total) * 100)));
    };
    xhr.onload = () => {
      let data: { url?: string; error?: string } = {};
      try { data = JSON.parse(xhr.responseText); } catch { data = {}; }
      if (xhr.status === 200 && data.url) finish(data.url, file);
      else fail(data.error || `Upload failed (HTTP ${xhr.status}).`);
    };
    xhr.onerror = () => fail('Network error — the upload could not reach the server.');
    xhr.onabort = () => { setState('idle'); setPct(0); };
    xhr.send(form);
  }

  async function start(file: File) {
    const ext = extOf(file.name);
    const allowed = kind === 'image' ? IMAGE_EXT : [...IMAGE_EXT, ...FILE_EXT];
    if (!allowed.includes(ext)) {
      fail(kind === 'image' ? 'Choose a JPG, PNG, WebP, GIF, AVIF or SVG image.' : 'Choose an image, PDF, Office document, CSV, TXT, ZIP or MP4.');
      return;
    }
    const limit = kind === 'image' ? MAX_IMAGE : MAX_FILE;
    if (file.size > limit) { fail(`File is larger than ${Math.round(limit / (1024 * 1024))} MB.`); return; }

    lastFileRef.current = file;
    cancelledRef.current = false;
    setState('up'); setErr(''); setPct(0); setLoaded(0); setTotal(file.size); setName(file.name);

    const folder = kind === 'image' ? 'raham/images' : 'raham/documents';
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const blob = await upload(`${folder}/${Date.now()}-${slug(file.name)}`, file, {
        access: 'public',
        handleUploadUrl: '/api/admin/upload',
        clientPayload: JSON.stringify({ kind }),
        multipart: file.size > 8 * 1024 * 1024,
        abortSignal: controller.signal,
        onUploadProgress: (p) => {
          setLoaded(p.loaded);
          setTotal(p.total || file.size);
          setPct(Math.min(99, Math.round(p.percentage)));
        },
      });
      if (cancelledRef.current) return;
      finish(blob.url, file);
    } catch (e) {
      if (cancelledRef.current || controller.signal.aborted) { setState('idle'); setPct(0); return; }
      const message = e instanceof Error ? e.message : '';
      if (/abort/i.test(message)) { setState('idle'); setPct(0); return; }
      viaServer(file);
    }
  }

  function cancel() {
    cancelledRef.current = true;
    abortRef.current?.abort();
    xhrRef.current?.abort();
    setState('idle'); setPct(0); setLoaded(0);
  }

  async function copyLink() {
    try { await navigator.clipboard.writeText(value); setCopied(true); } catch { setErr('Clipboard is unavailable in this browser.'); }
  }

  const isImg = kind === 'image';
  const busy = state === 'up';
  const ext = extOf(value || name);
  const baseName = value ? decodeURIComponent(value.split('/').pop() || value).replace(/^\d+-[a-z0-9]+-/i, '') : '';

  return (
    <FieldShell label={label} hint={hint}>
      <div
        className={`rounded-2xl border-2 border-dashed p-3 transition ${drag ? 'border-secondary bg-secondary/10' : busy ? 'border-secondary/50 bg-secondary/5' : 'border-gray-200 bg-gray-50/60'}`}
        onDragOver={(e) => { e.preventDefault(); if (!busy) setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files?.[0]; if (f && !busy) void start(f); }}
      >
        <div className="flex items-center gap-3">
          {isImg && value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-16 w-16 shrink-0 rounded-xl border border-gray-200 object-cover shadow-sm" />
          ) : (
            <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl ${value ? 'bg-primary text-secondary' : 'border border-gray-200 bg-white text-gray-300'}`}>
              <i className={`fas ${isImg ? 'fa-image' : value ? docIcon(ext) : 'fa-cloud-arrow-up'} text-xl`} aria-hidden="true" />
            </span>
          )}

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-gray-700">
              {busy ? name : value ? baseName : 'Drop a file here, upload, or pick from the library'}
            </p>

            {busy ? (
              <div className="mt-2">
                <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                  <span>Uploading to blob store</span>
                  <span className="tabular-nums text-primary">{pct}%</span>
                </div>
                <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-gray-200">
                  <div className="relative h-full rounded-full bg-gradient-to-r from-secondary via-secondaryDark to-goldDeep transition-[width] duration-200" style={{ width: `${Math.max(pct, 3)}%` }}>
                    <span className="absolute inset-0 animate-pulse bg-white/30" />
                  </div>
                </div>
                <p className="mt-1 text-[10px] tabular-nums text-gray-400">{bytes(loaded)} of {bytes(total)}</p>
              </div>
            ) : state === 'done' ? (
              <p className="mt-1 flex items-center gap-1.5 text-[11px] font-bold text-emerald-600">
                <i className="fas fa-circle-check" aria-hidden="true" /> Stored in blob · press Save &amp; publish
              </p>
            ) : state === 'err' ? (
              <p className="mt-1 text-[11px] font-bold text-red-500">{err}</p>
            ) : (
              <p className="mt-1 text-[11px] text-gray-400">
                {isImg ? 'JPG · PNG · WebP · GIF · AVIF · SVG — up to 15 MB' : 'PDF · Word · Excel · PowerPoint · CSV · TXT · ZIP · MP4 — up to 50 MB'}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1.5">
            {busy ? (
              <button type="button" onClick={cancel}
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs font-bold text-gray-500 transition hover:border-red-300 hover:text-red-500">
                <i className="fas fa-xmark" aria-hidden="true" /> Cancel
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                {value && (
                  <button type="button" onClick={() => { onChange(''); setState('idle'); }} aria-label="Remove file" title="Remove from this field"
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-gray-400 transition hover:bg-red-50 hover:text-red-500">
                    <i className="fas fa-trash-alt text-xs" aria-hidden="true" />
                  </button>
                )}
                <button type="button" onClick={() => setLibrary(true)} title="Browse media library"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs font-bold text-primary transition hover:border-secondary hover:bg-secondary/10">
                  <i className="fas fa-photo-film" aria-hidden="true" /> Library
                </button>
                <button type="button" onClick={() => inputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-accent">
                  <i className="fas fa-cloud-arrow-up" aria-hidden="true" /> {value ? 'Replace' : 'Upload'}
                </button>
              </div>
            )}

            {!busy && value && (
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => void copyLink()}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] font-bold text-gray-400 transition hover:bg-secondary/10 hover:text-goldDeep">
                  <i className={`fas ${copied ? 'fa-check text-emerald-500' : 'fa-link'}`} aria-hidden="true" /> {copied ? 'Copied' : 'Copy link'}
                </button>
                <a href={value} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] font-bold text-gray-400 transition hover:bg-gray-100 hover:text-primary">
                  <i className="fas fa-arrow-up-right-from-square" aria-hidden="true" /> Open
                </a>
              </div>
            )}
          </div>
        </div>

        {state === 'err' && lastFileRef.current && (
          <button type="button" onClick={() => { const f = lastFileRef.current; if (f) void start(f); }}
            className="mt-2.5 w-full rounded-xl border border-red-200 bg-red-50 py-2 text-[11px] font-bold text-red-600 transition hover:bg-red-100">
            <i className="fas fa-rotate-right mr-1.5" aria-hidden="true" /> Retry upload
          </button>
        )}

        <input ref={inputRef} type="file" className="hidden" accept={isImg ? IMG_ACCEPT : DOC_ACCEPT}
          onChange={(e) => { const f = e.target.files?.[0]; if (f) void start(f); e.target.value = ''; }} />

        {!busy && (
          <input className={`${inputCls} mt-2.5 !py-2 text-xs`}
            placeholder={isImg ? '…or paste an image URL' : '…or paste a document URL'}
            value={value} onChange={(e) => onChange(e.target.value)} />
        )}
      </div>

      <MediaLibrary open={library} kind={kind} onClose={() => setLibrary(false)} onSelect={(url) => { onChange(url); setState('idle'); }} />
    </FieldShell>
  );
}

/* ───────── structure helpers ───────── */

export function setIn<T>(obj: T, path: (string | number)[], value: unknown): T {
  if (path.length === 0) return value as T;
  const [k, ...rest] = path;
  if (Array.isArray(obj)) {
    const arr = [...obj];
    arr[k as number] = setIn(arr[k as number], rest, value);
    return arr as unknown as T;
  }
  const o = { ...(obj as Record<string, unknown>) };
  o[k as string] = setIn(o[k as string], rest, value);
  return o as T;
}

function IconBtn({ icon, label, onClick, danger }: { icon: string; label: string; onClick: () => void; danger?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label}
      className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs transition ${danger ? 'text-gray-400 hover:bg-red-50 hover:text-red-500' : 'text-gray-400 hover:bg-gray-100 hover:text-primary'}`}>
      <i className={`fas ${icon}`} aria-hidden="true" />
    </button>
  );
}

function RowControls({ i, len, onMove, onRemove }: { i: number; len: number; onMove: (dir: -1 | 1) => void; onRemove: () => void }) {
  return (
    <span className="flex shrink-0 gap-1">
      <span className={i === 0 ? 'pointer-events-none opacity-30' : ''}><IconBtn icon="fa-arrow-up" label="Move up" onClick={() => onMove(-1)} /></span>
      <span className={i === len - 1 ? 'pointer-events-none opacity-30' : ''}><IconBtn icon="fa-arrow-down" label="Move down" onClick={() => onMove(1)} /></span>
      <IconBtn icon="fa-trash-alt" label="Remove" danger onClick={onRemove} />
    </span>
  );
}

const addBtn = 'w-full rounded-xl border-2 border-dashed border-gray-200 py-3 text-xs font-bold text-gray-500 transition hover:border-secondary hover:bg-secondary/5 hover:text-primary';

export function FieldRenderer({ field, value, onChange }: { field: Field; value: unknown; onChange: (v: unknown) => void }) {
  switch (field.type) {
    case 'text': return <TextInput label={field.label} hint={field.hint} placeholder={field.placeholder} value={(value as string) ?? ''} onChange={onChange} />;
    case 'area': return <TextArea label={field.label} hint={field.hint} rows={field.rows ?? 3} value={(value as string) ?? ''} onChange={onChange} />;
    case 'image': return <UploadField kind="image" label={field.label} hint={field.hint} value={(value as string) ?? ''} onChange={onChange} />;
    case 'file': return <UploadField kind="file" label={field.label} hint={field.hint} value={(value as string) ?? ''} onChange={onChange} />;
    case 'tags': return <TagsInput label={field.label} value={(value as string[]) ?? []} onChange={onChange} />;
    case 'lines': return <LinesInput label={field.label} rows={field.rows} value={(value as string[]) ?? []} onChange={onChange} />;
    case 'bool': return <Toggle label={field.label} value={!!value} onChange={onChange} />;
    case 'group': {
      const obj = (value as Record<string, unknown>) ?? {};
      return (
        <div className="space-y-4 rounded-2xl border border-gray-100 bg-gray-50/60 p-4">
          <p className={labelCls}>{field.label}</p>
          {(field.fields ?? []).map((f) => <FieldRenderer key={f.key} field={f} value={obj[f.key]} onChange={(v) => onChange(setIn(obj, [f.key], v))} />)}
        </div>
      );
    }
    case 'images': {
      const list = (value as string[]) ?? [];
      const move = (i: number, dir: -1 | 1) => { const j = i + dir; if (j < 0 || j >= list.length) return; const a = [...list]; [a[i], a[j]] = [a[j], a[i]]; onChange(a); };
      return (
        <FieldShell label={field.label} hint={field.hint}>
          <div className="space-y-3">
            {list.map((url, i) => (
              <div key={i} className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">{field.itemLabel ?? 'Image'} {i + 1}</span>
                  <RowControls i={i} len={list.length} onMove={(dir) => move(i, dir)} onRemove={() => onChange(list.filter((_, x) => x !== i))} />
                </div>
                <UploadField kind="image" label="Image" value={url} onChange={(v) => onChange(setIn(list, [i], v))} />
              </div>
            ))}
            <button type="button" onClick={() => onChange([...list, ''])} className={addBtn}><i className="fas fa-plus mr-1.5" aria-hidden="true" /> Add {field.itemLabel ?? 'image'}</button>
          </div>
        </FieldShell>
      );
    }
    case 'list': {
      const items = (value as Record<string, unknown>[]) ?? [];
      const move = (i: number, dir: -1 | 1) => { const j = i + dir; if (j < 0 || j >= items.length) return; const a = [...items]; [a[i], a[j]] = [a[j], a[i]]; onChange(a); };
      return (
        <FieldShell label={field.label} hint={field.hint}>
          <div className="space-y-3">
            {items.map((item, i) => (
              <div key={i} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:border-secondary/40">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-extrabold text-primary">
                    <span className="mr-2 rounded-md bg-secondary/15 px-1.5 py-0.5 text-[10px] text-goldDeep">{i + 1}</span>
                    {String(item[field.titleKey ?? 'title'] ?? field.itemLabel ?? 'Item')}
                  </span>
                  <RowControls i={i} len={items.length} onMove={(dir) => move(i, dir)} onRemove={() => onChange(items.filter((_, x) => x !== i))} />
                </div>
                <div className="space-y-4">
                  {(field.fields ?? []).map((f) => <FieldRenderer key={f.key} field={f} value={item[f.key]} onChange={(v) => onChange(setIn(items, [i, f.key], v))} />)}
                </div>
              </div>
            ))}
            <button type="button" onClick={() => onChange([...items, structuredClone(field.newItem ?? {})])} className={addBtn}><i className="fas fa-plus mr-1.5" aria-hidden="true" /> Add {field.itemLabel ?? 'item'}</button>
          </div>
        </FieldShell>
      );
    }
    default: return null;
  }
}