'use client';
// components/admin/MediaLibrary.tsx
import { useCallback, useEffect, useMemo, useState } from 'react';

export type MediaItem = {
  url: string; pathname: string; name: string; size: number;
  uploadedAt: string; kind: 'image' | 'file'; ext: string;
};

type Tab = 'image' | 'file' | 'all';
type Sort = 'new' | 'old' | 'name' | 'size';

function bytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function iconFor(ext: string): string {
  if (ext === 'pdf') return 'fa-file-pdf';
  if (ext === 'doc' || ext === 'docx') return 'fa-file-word';
  if (ext === 'xls' || ext === 'xlsx' || ext === 'csv') return 'fa-file-excel';
  if (ext === 'ppt' || ext === 'pptx') return 'fa-file-powerpoint';
  if (ext === 'zip') return 'fa-file-archive';
  if (ext === 'mp4') return 'fa-file-video';
  return 'fa-file-alt';
}

export default function MediaLibrary({
  open, kind, onClose, onSelect,
}: {
  open: boolean;
  kind: 'image' | 'file';
  onClose: () => void;
  onSelect: (url: string) => void;
}) {
  const [tab, setTab] = useState<Tab>(kind);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [state, setState] = useState<'idle' | 'loading' | 'more' | 'error'>('loading');
  const [error, setError] = useState('');
  const [enabled, setEnabled] = useState(true);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<Sort>('new');
  const [confirm, setConfirm] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (nextCursor?: string) => {
    setState(nextCursor ? 'more' : 'loading');
    setError('');
    try {
      const params = new URLSearchParams({ kind: tab, limit: '60' });
      if (nextCursor) params.set('cursor', nextCursor);
      const res = await fetch(`/api/admin/media?${params}`, { cache: 'no-store' });
      const data = (await res.json()) as {
        enabled?: boolean; items?: MediaItem[]; cursor?: string | null; hasMore?: boolean; error?: string;
      };
      if (!res.ok) throw new Error(data.error || 'Could not load the media library.');
      setEnabled(data.enabled !== false);
      setItems((prev) => (nextCursor ? [...prev, ...(data.items ?? [])] : data.items ?? []));
      setCursor(data.cursor ?? null);
      setHasMore(Boolean(data.hasMore));
      setState('idle');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load the media library.');
      setState('error');
    }
  }, [tab]);

  useEffect(() => {
    if (!open) return;
    setTab(kind);
  }, [open, kind]);

  useEffect(() => {
    if (!open) return;
    setItems([]); setCursor(null); setConfirm(null);
    void load();
  }, [open, tab, load]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, onClose]);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(null), 1600);
    return () => clearTimeout(id);
  }, [copied]);

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = needle ? items.filter((i) => i.name.toLowerCase().includes(needle)) : [...items];
    list.sort((a, b) => {
      if (sort === 'new') return b.uploadedAt.localeCompare(a.uploadedAt);
      if (sort === 'old') return a.uploadedAt.localeCompare(b.uploadedAt);
      if (sort === 'name') return a.name.localeCompare(b.name);
      return b.size - a.size;
    });
    return list;
  }, [items, q, sort]);

  async function remove(url: string) {
    setBusy(true);
    const snapshot = items;
    setItems((prev) => prev.filter((i) => i.url !== url));
    setConfirm(null);
    try {
      const res = await fetch('/api/admin/media', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urls: [url] }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || 'Delete failed.');
      }
    } catch (e) {
      setItems(snapshot);
      setError(e instanceof Error ? e.message : 'Delete failed.');
    } finally {
      setBusy(false);
    }
  }

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(url);
    } catch {
      setError('Clipboard is unavailable in this browser.');
    }
  }

  if (!open) return null;

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: 'image', label: 'Images', icon: 'fa-image' },
    { key: 'file', label: 'Documents', icon: 'fa-file-alt' },
    { key: 'all', label: 'All files', icon: 'fa-layer-group' },
  ];

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Media library">
      <style>{`
        .rg-media-scroll{scrollbar-width:thin;scrollbar-color:rgba(200,160,70,.55) rgba(15,25,45,.06)}
        .rg-media-scroll::-webkit-scrollbar{width:10px}
        .rg-media-scroll::-webkit-scrollbar-track{background:rgba(15,25,45,.05);border-radius:99px}
        .rg-media-scroll::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#E4B75C,#B98A2E);border-radius:99px;border:2px solid transparent;background-clip:padding-box}
        .rg-media-scroll::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,#F0C874,#A87A22);background-clip:padding-box}
      `}</style>

      <button type="button" aria-label="Close library" onClick={onClose}
        className="absolute inset-0 cursor-default bg-primary/70 backdrop-blur-sm" />

      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-secondary/25 bg-white shadow-2xl sm:rounded-3xl">
        {/* header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-gradient-to-r from-primary via-primary to-accent px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-secondary">
              <i className="fas fa-photo-film" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-bold leading-tight">Media Library</h2>
              <p className="text-[11px] text-white/60">Stored in your blob store · {items.length} loaded</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => void load()} disabled={state === 'loading'}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/20 disabled:opacity-50">
              <i className={`fas fa-rotate ${state === 'loading' ? 'fa-spin' : ''}`} aria-hidden="true" /> Refresh
            </button>
            <button type="button" onClick={onClose} aria-label="Close"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20">
              <i className="fas fa-times" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* controls */}
        <div className="flex flex-wrap items-center gap-3 border-b border-gray-100 bg-gray-50/70 px-5 py-3">
          <div className="flex gap-1 rounded-xl bg-white p-1 shadow-sm">
            {tabs.map((t) => (
              <button key={t.key} type="button" onClick={() => setTab(t.key)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition ${tab === t.key ? 'bg-primary text-secondary' : 'text-gray-500 hover:bg-gray-100 hover:text-primary'}`}>
                <i className={`fas ${t.icon}`} aria-hidden="true" /> {t.label}
              </button>
            ))}
          </div>
          <div className="relative min-w-[180px] flex-1">
            <i className="fas fa-search pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-300" aria-hidden="true" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search files…"
              className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-secondary focus:ring-4 focus:ring-secondary/15" />
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort files"
            className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-bold text-gray-600 outline-none transition focus:border-secondary focus:ring-4 focus:ring-secondary/15">
            <option value="new">Newest first</option>
            <option value="old">Oldest first</option>
            <option value="name">Name A–Z</option>
            <option value="size">Largest first</option>
          </select>
        </div>

        {/* body */}
        <div className="rg-media-scroll flex-1 overflow-y-auto bg-white p-5">
          {!enabled ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-500"><i className="fas fa-plug-circle-exclamation text-xl" aria-hidden="true" /></span>
              <p className="text-sm font-bold text-primary">Blob storage isn’t configured</p>
              <p className="max-w-sm text-xs text-gray-500">Add <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono">BLOB_READ_WRITE_TOKEN</code> to your environment, then restart the server.</p>
            </div>
          ) : state === 'loading' ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="animate-pulse rounded-2xl border border-gray-100 p-3">
                  <div className="mb-3 h-28 rounded-xl bg-gray-100" />
                  <div className="h-3 w-3/4 rounded bg-gray-100" />
                  <div className="mt-2 h-2.5 w-1/2 rounded bg-gray-100" />
                </div>
              ))}
            </div>
          ) : state === 'error' ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500"><i className="fas fa-triangle-exclamation text-xl" aria-hidden="true" /></span>
              <p className="text-sm font-bold text-primary">{error}</p>
              <button type="button" onClick={() => void load()} className="rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-white transition hover:bg-accent">Try again</button>
            </div>
          ) : !visible.length ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondaryDark"><i className="fas fa-inbox text-xl" aria-hidden="true" /></span>
              <p className="text-sm font-bold text-primary">{q ? 'No files match your search' : 'Nothing here yet'}</p>
              <p className="max-w-sm text-xs text-gray-500">{q ? 'Clear the search to see everything in this tab.' : 'Upload an image or document from any field and it will appear here for reuse.'}</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {visible.map((item) => (
                  <div key={item.url}
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-secondary hover:shadow-lg">
                    <button type="button" onClick={() => { onSelect(item.url); onClose(); }}
                      className="relative block h-28 w-full overflow-hidden bg-gray-50" aria-label={`Use ${item.name}`}>
                      {item.kind === 'image' ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.url} alt={item.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center text-primary/70">
                          <i className={`fas ${iconFor(item.ext)} text-3xl`} aria-hidden="true" />
                        </span>
                      )}
                      <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-primary/85 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-secondary opacity-0 transition group-hover:opacity-100">
                        <i className="fas fa-check" aria-hidden="true" /> Use this
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col p-3">
                      <p className="truncate text-[12px] font-bold text-primary" title={item.name}>{item.name}</p>
                      <p className="mt-0.5 text-[10px] uppercase tracking-wider text-gray-400">
                        {bytes(item.size)} · {new Date(item.uploadedAt).toLocaleDateString()}
                      </p>

                      {confirm === item.url ? (
                        <div className="mt-2.5 flex items-center gap-1.5">
                          <button type="button" disabled={busy} onClick={() => void remove(item.url)}
                            className="flex-1 rounded-lg bg-red-500 px-2 py-1.5 text-[11px] font-bold text-white transition hover:bg-red-600 disabled:opacity-50">Delete</button>
                          <button type="button" onClick={() => setConfirm(null)}
                            className="flex-1 rounded-lg bg-gray-100 px-2 py-1.5 text-[11px] font-bold text-gray-600 transition hover:bg-gray-200">Keep</button>
                        </div>
                      ) : (
                        <div className="mt-2.5 flex items-center gap-1">
                          <button type="button" onClick={() => void copy(item.url)} title="Copy URL" aria-label="Copy URL"
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 transition hover:bg-secondary/10 hover:text-goldDeep">
                            <i className={`fas ${copied === item.url ? 'fa-check text-emerald-500' : 'fa-link'} text-[11px]`} aria-hidden="true" />
                          </button>
                          <a href={item.url} target="_blank" rel="noopener noreferrer" title="Open in new tab" aria-label="Open in new tab"
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-primary">
                            <i className="fas fa-arrow-up-right-from-square text-[11px]" aria-hidden="true" />
                          </a>
                          <button type="button" onClick={() => setConfirm(item.url)} title="Delete from storage" aria-label="Delete from storage"
                            className="ml-auto flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-500">
                            <i className="fas fa-trash-alt text-[11px]" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {hasMore && (
                <button type="button" onClick={() => cursor && void load(cursor)} disabled={state === 'more'}
                  className="mt-5 w-full rounded-xl border-2 border-dashed border-gray-200 py-3 text-xs font-bold text-gray-500 transition hover:border-secondary hover:bg-secondary/5 hover:text-primary disabled:opacity-50">
                  <i className={`fas ${state === 'more' ? 'fa-circle-notch fa-spin' : 'fa-chevron-down'} mr-1.5`} aria-hidden="true" />
                  {state === 'more' ? 'Loading…' : 'Load more files'}
                </button>
              )}
            </>
          )}

          {error && state !== 'error' && (
            <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-600">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}