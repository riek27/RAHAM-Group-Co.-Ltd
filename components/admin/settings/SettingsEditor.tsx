'use client';
// components/admin/settings/SettingsEditor.tsx
import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { SiteSettings } from '@/lib/settings';
import { FieldRenderer, setIn } from '@/components/admin/ui';
import { SETTINGS_SECTIONS } from './schema';

/**
 * The API may return either:
 *   { success: true, settings: SiteSettings }   (recommended — lib/settings version)
 *   { ok: true, content: SiteSettings }         (legacy shape)
 *   { success: true }                            (minimal — no echo)
 * All three are accepted below.
 */
type SaveResponse = {
  success?: boolean;
  ok?: boolean;
  settings?: SiteSettings;
  content?: SiteSettings;
  error?: string;
};

export default function SettingsEditor({
  initial,
  initialSection = 'brand',
}: {
  initial: SiteSettings;
  initialSection?: string;
}) {
  const router = useRouter();
  const [content, setContent] = useState<SiteSettings>(initial);
  const [saved, setSaved] = useState<SiteSettings>(initial);
  const [active, setActive] = useState<string>(initialSection);
  const [query, setQuery] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);
  const [endpoint, setEndpoint] = useState<'checking' | 'ok' | 'missing'>('checking');

  const q = query.trim().toLowerCase();
  const dirty = useMemo(
    () => JSON.stringify(content) !== JSON.stringify(saved),
    [content, saved],
  );

  const modified = useMemo(() => {
    const m: Record<string, boolean> = {};
    for (const s of SETTINGS_SECTIONS) {
      const cur = (content as Record<string, unknown>)[s.key];
      const old = (saved as Record<string, unknown>)[s.key];
      m[s.key] = JSON.stringify(cur) !== JSON.stringify(old);
    }
    return m;
  }, [content, saved]);

  const matches = useCallback(
    (key: string) => {
      const s = SETTINGS_SECTIONS.find((x) => x.key === key);
      if (!s || !q) return true;
      return (
        s.label.toLowerCase().includes(q) ||
        s.fields.some((f) => f.label.toLowerCase().includes(q))
      );
    },
    [q],
  );

  const railSections = SETTINGS_SECTIONS.filter((s) => matches(s.key));
  const section =
    SETTINGS_SECTIONS.find((s) => s.key === active) ?? SETTINGS_SECTIONS[0];
  const sectionData = (content as Record<string, unknown>)[section.key] as Record<
    string,
    unknown
  >;
  const filtered = q
    ? section.fields.filter(
        (f) =>
          f.label.toLowerCase().includes(q) ||
          section.label.toLowerCase().includes(q),
      )
    : section.fields;
  const fields = filtered.length ? filtered : section.fields;

  /* Probe the save API once on mount to show a warning banner if missing. */
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/admin/settings', { cache: 'no-store' });
        if (cancelled) return;
        if (res.status === 404) setEndpoint('missing');
        else if (res.status === 401)
          router.replace('/admin/login?next=%2Fadmin%2Fsettings');
        else setEndpoint('ok');
      } catch {
        if (!cancelled) setEndpoint('ok');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  /* If the search hides the current section, jump to the first visible one. */
  useEffect(() => {
    if (q && railSections.length && !matches(active)) setActive(railSections[0].key);
  }, [q, railSections, active, matches]);

  /* Warn before leaving the page with unsaved changes. */
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);

  /* Auto-dismiss toasts. */
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(id);
  }, [toast]);

  const save = useCallback(async () => {
    if (saving || !dirty) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });

      // Parse best-effort — some responses may be empty or non-JSON.
      let data: SaveResponse | null = null;
      try {
        const text = await res.text();
        data = text ? (JSON.parse(text) as SaveResponse) : null;
      } catch {
        data = null;
      }

      if (res.ok) {
        // Trust any 2xx as success. Use echoed settings if present,
        // otherwise assume the payload we just sent is what was stored.
        const next: SiteSettings =
          data?.settings ?? data?.content ?? content;
        setContent(next);
        setSaved(next);
        setSavedAt(
          new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        );
        setToast({
          ok: true,
          msg: 'Published — header & footer updated across the site.',
        });
        router.refresh();
      } else if (res.status === 404) {
        setEndpoint('missing');
        setToast({
          ok: false,
          msg: 'Save API not found (404). Create app/api/admin/settings/route.ts.',
        });
      } else if (res.status === 401) {
        setToast({ ok: false, msg: 'Session expired — redirecting to sign in…' });
        setTimeout(
          () => router.replace('/admin/login?next=%2Fadmin%2Fsettings'),
          900,
        );
      } else {
        setToast({
          ok: false,
          msg: data?.error || `Save failed (HTTP ${res.status}).`,
        });
      }
    } catch {
      setToast({ ok: false, msg: 'Network error — the server could not be reached.' });
    } finally {
      setSaving(false);
    }
  }, [saving, dirty, content, router]);

  /* Cmd/Ctrl + S to save. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        void save();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [save]);

  return (
    <div className="space-y-6">
      {endpoint === 'missing' && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4"
        >
          <i
            className="fas fa-exclamation-triangle mt-0.5 text-red-500"
            aria-hidden="true"
          />
          <div className="text-sm text-red-700">
            <p className="font-bold">
              Publishing is unavailable — the save API is missing.
            </p>
            <p className="mt-1 text-[13px]">
              Create{' '}
              <code className="rounded bg-red-100 px-1.5 py-0.5 font-mono text-[12px]">
                app/api/admin/settings/route.ts
              </code>{' '}
              and restart the server.
            </p>
          </div>
        </div>
      )}

      <div className="sticky top-14 z-20 rounded-2xl border border-gray-100 bg-white/90 p-4 shadow-sm backdrop-blur lg:top-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">
              Content · Global
            </p>
            <h1 className="truncate text-xl font-bold text-primary">
              Site Settings Editor
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold ${
                dirty
                  ? 'bg-amber-50 text-amber-600'
                  : 'bg-emerald-50 text-emerald-600'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  dirty ? 'animate-pulse bg-amber-500' : 'bg-emerald-500'
                }`}
              />
              {dirty
                ? 'Unsaved changes'
                : savedAt
                ? `Published ${savedAt}`
                : 'All changes saved'}
            </span>
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-primary transition hover:border-secondary hover:bg-secondary/10"
            >
              <i className="fas fa-external-link-alt" aria-hidden="true" /> View live
            </Link>
            {dirty && (
              <button
                type="button"
                onClick={() => setContent(saved)}
                disabled={saving}
                className="rounded-xl px-4 py-2.5 text-xs font-bold text-gray-500 transition hover:bg-gray-100 disabled:opacity-50"
              >
                Discard
              </button>
            )}
            <button
              type="button"
              onClick={save}
              disabled={saving || !dirty || endpoint === 'missing'}
              className="inline-flex items-center gap-2 rounded-xl bg-secondary px-5 py-2.5 text-sm font-bold text-primary shadow-sm transition hover:bg-secondaryDark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <i
                className={`fas ${
                  saving ? 'fa-circle-notch fa-spin' : 'fa-cloud-upload-alt'
                }`}
                aria-hidden="true"
              />
              {saving ? 'Publishing…' : 'Save & publish'}
              <kbd className="ml-1 hidden rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold lg:inline">
                ⌘S
              </kbd>
            </button>
          </div>
        </div>
        <div className="relative mt-3">
          <i
            className="fas fa-search pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-300"
            aria-hidden="true"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search — e.g. logo, top bar, social, footer, directions…"
            className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-2.5 pl-9 pr-9 text-sm outline-none transition focus:border-secondary focus:bg-white focus:ring-4 focus:ring-secondary/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary"
            >
              <i className="fas fa-times-circle" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <nav className="h-fit rounded-2xl border border-gray-100 bg-white p-2.5 shadow-sm lg:sticky lg:top-44">
          <div className="flex gap-1 overflow-x-auto lg:max-h-[calc(100vh-14rem)] lg:flex-col lg:overflow-y-auto">
            {railSections.map((s) => {
              const on = s.key === active;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setActive(s.key)}
                  className={`relative flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13px] font-semibold transition ${
                    on
                      ? 'bg-primary text-secondary'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-primary'
                  }`}
                >
                  {on && (
                    <span className="absolute left-0 top-1/2 hidden h-5 w-1 -translate-y-1/2 rounded-full bg-secondary lg:block" />
                  )}
                  <i className={`${s.icon} w-4 text-center`} aria-hidden="true" />
                  {s.label}
                  {modified[s.key] && (
                    <span
                      className="ml-auto h-2 w-2 shrink-0 rounded-full bg-amber-400"
                      title="Unsaved edits"
                    />
                  )}
                </button>
              );
            })}
            {!railSections.length && (
              <p className="px-3 py-4 text-xs text-gray-400">
                No section matches &quot;{query}&quot;.
              </p>
            )}
          </div>
        </nav>

        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div>
              <h2 className="flex items-center gap-2.5 text-lg font-bold text-primary">
                <i
                  className={`${section.icon} text-secondaryDark`}
                  aria-hidden="true"
                />{' '}
                {section.label}
              </h2>
              <p className="mt-0.5 text-xs text-gray-400">
                Changes apply to the header and footer on every page. Logos
                upload with live progress to your blob store.
              </p>
            </div>
            <span className="rounded-full bg-gray-50 px-3 py-1 text-[11px] font-bold text-gray-400">
              {fields.length} fields
            </span>
          </div>
          <div className="space-y-5">
            {fields.map((f) => (
              <FieldRenderer
                key={f.key}
                field={f}
                value={sectionData[f.key]}
                onChange={(v) =>
                  setContent(
                    (c) =>
                      setIn(
                        c as Record<string, unknown>,
                        [section.key, f.key],
                        v,
                      ) as SiteSettings,
                  )
                }
              />
            ))}
          </div>
        </section>
      </div>

      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-50 flex max-w-[92vw] items-center gap-3 rounded-2xl px-5 py-3.5 text-sm font-semibold text-white shadow-2xl ${
            toast.ok ? 'bg-primary' : 'bg-red-600'
          }`}
        >
          <i
            className={`fas ${
              toast.ok
                ? 'fa-check-circle text-secondary'
                : 'fa-exclamation-circle'
            }`}
            aria-hidden="true"
          />
          <span className="min-w-0">{toast.msg}</span>
          {toast.ok && (
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 shrink-0 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold text-secondary hover:bg-white/20"
            >
              View live
            </Link>
          )}
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss"
            className="shrink-0 rounded-lg px-2 py-1 text-white/60 hover:bg-white/10 hover:text-white"
          >
            <i className="fas fa-times" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}