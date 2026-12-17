'use client';
// components/news/NewsBoard.tsx
import { useEffect, useMemo, useRef, useState } from 'react';
import type { NewsArticle } from '@/lib/news';

type Story = NewsArticle & { id: number };

const ts = (v: string) => {
  const t = Date.parse(v);
  return Number.isNaN(t) ? 0 : t;
};

const fmtDate = (v: string) => {
  const t = Date.parse(v);
  if (Number.isNaN(t)) return v;
  return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
};

const BOARD_CSS = `
@keyframes newsIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
.news-card { animation: newsIn .5s ease both; }
.news-scroll { scrollbar-width: thin; scrollbar-color: #8F7335 rgba(15, 42, 74, 0.08); }
.news-scroll::-webkit-scrollbar { width: 8px; }
.news-scroll::-webkit-scrollbar-track { background: rgba(15, 42, 74, 0.06); border-radius: 8px; }
.news-scroll::-webkit-scrollbar-thumb { background: #8F7335; border-radius: 8px; }
.news-scroll::-webkit-scrollbar-thumb:hover { background: #C9A227; }
@media (prefers-reduced-motion: reduce) { .news-card { animation: none !important; } }
`;

export default function NewsBoard({
  articles,
  emptyTitle,
  emptyBody,
}: {
  articles: NewsArticle[];
  emptyTitle: string;
  emptyBody: string;
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState<number | null>(null);
  const copyTimer = useRef<number | null>(null);

  const stories: Story[] = useMemo(() => articles.map((a, i) => ({ ...a, id: i })), [articles]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(articles.map((a) => a.category).filter(Boolean)))],
    [articles],
  );

  const counts = useMemo(() => {
    const m: Record<string, number> = { All: articles.length };
    for (const a of articles) if (a.category) m[a.category] = (m[a.category] ?? 0) + 1;
    return m;
  }, [articles]);

  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    const list = stories.filter((a) => {
      if (category !== 'All' && a.category !== category) return false;
      if (!q) return true;
      const hay = `${a.title} ${a.excerpt} ${a.category} ${a.author} ${a.body.join(' ')} ${a.tags.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
    return list.sort((x, y) => (sort === 'newest' ? ts(y.date) - ts(x.date) : ts(x.date) - ts(y.date)));
  }, [stories, category, q, sort]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  useEffect(() => {
    const m = window.location.hash.match(/^#article-(\d+)$/);
    if (m) setOpen({ [Number(m[1])]: true });
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const toggle = (id: number) => setOpen((o) => ({ ...o, [id]: !o[id] }));

  const copyLink = async (id: number) => {
    const url = `${window.location.origin}/news#article-${id}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* clipboard unavailable */ }
      ta.remove();
    }
    setCopied(id);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(null), 2000);
  };

  const reset = () => {
    setQuery('');
    setCategory('All');
    setSort('newest');
  };

  const meta = (a: Story) => (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-gray-400 font-semibold">
      <span className="inline-flex items-center gap-1.5">
        <i className="fas fa-calendar-alt text-secondaryDark" aria-hidden="true" /> {fmtDate(a.date)}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <i className="fas fa-clock text-secondaryDark" aria-hidden="true" /> {a.readTime}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <i className="fas fa-user text-secondaryDark" aria-hidden="true" /> {a.author}
      </span>
    </div>
  );

  const tagRow = (a: Story) =>
    a.tags.filter(Boolean).length > 0 ? (
      <div className="flex flex-wrap gap-1.5 mt-4">
        {a.tags.filter(Boolean).map((t, i) => (
          <span key={i} className="inline-flex items-center gap-1.5 text-[11px] bg-light border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full">
            <i className="fas fa-tag text-[9px] text-secondaryDark" aria-hidden="true" /> {t}
          </span>
        ))}
      </div>
    ) : null;

  const bodyBlock = (a: Story) => (
    <div
      className={`grid transition-all duration-500 ease-in-out ${open[a.id] ? 'grid-rows-[1fr] opacity-100 mt-5' : 'grid-rows-[0fr] opacity-0 mt-0'}`}
    >
      <div className="overflow-hidden">
        <div id={`body-${a.id}`} className="news-scroll max-h-[460px] overflow-y-auto pr-3 border-l-2 border-secondary pl-4 space-y-4">
          {a.body.filter(Boolean).map((p, i) => (
            <p
              key={i}
              className={`text-sm leading-relaxed text-gray-600 ${i === 0 ? 'first-letter:float-left first-letter:mr-2 first-letter:font-heading first-letter:text-5xl first-letter:leading-[0.8] first-letter:text-secondaryDark first-letter:font-bold' : ''}`}
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  );

  const actions = (a: Story) => (
    <div className="flex flex-wrap items-center gap-3 mt-5">
      <button
        type="button"
        onClick={() => toggle(a.id)}
        aria-expanded={!!open[a.id]}
        aria-controls={`body-${a.id}`}
        className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition shadow-sm ${open[a.id] ? 'bg-secondary text-primary hover:bg-secondaryDark' : 'bg-primary text-white hover:bg-accent'}`}
      >
        {open[a.id] ? 'Read less' : 'Read more'}
        <i className={`fas fa-chevron-down text-xs transition-transform duration-300 ${open[a.id] ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => copyLink(a.id)}
        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-gray-500 hover:border-secondary hover:text-primary hover:bg-secondary/10 transition"
      >
        <i className={`fas ${copied === a.id ? 'fa-check text-emerald-500' : 'fa-link'}`} aria-hidden="true" />
        {copied === a.id ? 'Link copied' : 'Copy link'}
      </button>
    </div>
  );

  return (
    <div>
      <style>{BOARD_CSS}</style>

      {/* ── FILTER BAR ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 md:p-5 mb-10">
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
          <div className="relative flex-1">
            <i className="fas fa-search pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-300" aria-hidden="true" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stories — titles, topics, tags, full text…"
              aria-label="Search stories"
              className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-2.5 pl-9 pr-9 text-sm outline-none transition focus:border-secondary focus:bg-white focus:ring-4 focus:ring-secondary/15"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary">
                <i className="fas fa-times-circle" aria-hidden="true" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-xl border border-gray-200 p-1 bg-gray-50/70" role="group" aria-label="Sort stories">
              <button type="button" onClick={() => setSort('newest')} aria-pressed={sort === 'newest'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${sort === 'newest' ? 'bg-primary text-secondary shadow-sm' : 'text-gray-500 hover:text-primary'}`}>
                <i className="fas fa-sort-amount-down" aria-hidden="true" /> Newest
              </button>
              <button type="button" onClick={() => setSort('oldest')} aria-pressed={sort === 'oldest'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${sort === 'oldest' ? 'bg-primary text-secondary shadow-sm' : 'text-gray-500 hover:text-primary'}`}>
                <i className="fas fa-sort-amount-up" aria-hidden="true" /> Oldest
              </button>
            </div>
            <span className="text-[11px] uppercase tracking-widest text-gray-400 font-bold">
              {filtered.length} of {articles.length} stories
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {categories.map((cat) => {
            const on = category === cat;
            return (
              <button key={cat} type="button" onClick={() => setCategory(cat)} aria-pressed={on}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 ${on ? 'bg-primary text-secondary shadow-sm' : 'border border-gray-200 bg-light/60 text-gray-500 hover:border-secondary hover:text-primary hover:-translate-y-0.5'}`}>
                {cat}
                <span className={`text-[10px] rounded-full px-2 py-0.5 ${on ? 'bg-secondary/20 text-secondary' : 'bg-secondary/15 text-secondaryDark'}`}>
                  {counts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── EMPTY STATE ── */}
      {filtered.length === 0 && (
        <div className="news-card bg-white rounded-[2rem] border border-gray-100 p-12 text-center">
          <span className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5">
            <i className="fas fa-newspaper text-2xl text-secondaryDark" aria-hidden="true" />
          </span>
          <h3 className="font-heading text-2xl font-bold text-primary mb-2">{emptyTitle}</h3>
          <p className="text-gray-500 text-sm max-w-md mx-auto mb-6">{emptyBody}</p>
          <button type="button" onClick={reset}
            className="inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3 text-sm font-bold text-primary hover:bg-secondaryDark transition shadow-sm">
            <i className="fas fa-undo" aria-hidden="true" /> Clear filters
          </button>
        </div>
      )}

      {/* ── FEATURED STORY ── */}
      {featured && (
        <article id={`article-${featured.id}`}
          className="news-card scroll-mt-28 group bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-secondary/50 transition-all duration-300 overflow-hidden grid lg:grid-cols-2 mb-10">
          <div className="relative h-64 md:h-80 lg:h-auto overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={featured.image} alt={featured.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent pointer-events-none" />
            <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-secondary text-primary px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest shadow-lg">
              <i className="fas fa-star text-[10px]" aria-hidden="true" /> Featured
            </span>
            {featured.category && (
              <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-primary/70 backdrop-blur border border-white/15 px-3.5 py-1.5 text-[11px] font-bold text-white">
                <i className="fas fa-folder-open text-secondary text-[10px]" aria-hidden="true" /> {featured.category}
              </span>
            )}
          </div>
          <div className="p-6 md:p-10 flex flex-col">
            {meta(featured)}
            <h3 className="font-heading text-2xl md:text-4xl font-bold text-primary leading-tight mt-3">{featured.title}</h3>
            <div className="w-12 h-1 bg-secondary rounded mt-4 mb-4" />
            <p className="text-gray-600 leading-relaxed">{featured.excerpt}</p>
            {bodyBlock(featured)}
            {tagRow(featured)}
            {actions(featured)}
          </div>
        </article>
      )}

      {/* ── STORY GRID ── */}
      {rest.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6 items-start">
          {rest.map((a, i) => (
            <article key={a.id} id={`article-${a.id}`} style={{ animationDelay: `${(i + 1) * 70}ms` }}
              className="news-card scroll-mt-28 group bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-secondary/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
              <div className="relative h-52 overflow-hidden shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.image} alt={a.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent pointer-events-none" />
                {a.category && (
                  <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-primary/70 backdrop-blur border border-white/15 px-3.5 py-1.5 text-[11px] font-bold text-white">
                    <i className="fas fa-folder-open text-secondary text-[10px]" aria-hidden="true" /> {a.category}
                  </span>
                )}
                <span className="absolute top-4 right-4 rounded-full bg-white/10 border border-white/20 backdrop-blur px-3 py-1.5 text-[11px] font-bold text-white">
                  {fmtDate(a.date)}
                </span>
              </div>
              <div className="p-6 md:p-7 flex flex-col flex-1">
                {meta(a)}
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary leading-tight mt-2.5">{a.title}</h3>
                <div className="w-10 h-1 bg-secondary rounded mt-3 mb-3.5" />
                <p className="text-gray-600 text-sm leading-relaxed">{a.excerpt}</p>
                {bodyBlock(a)}
                {tagRow(a)}
                <div className="mt-auto">{actions(a)}</div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}