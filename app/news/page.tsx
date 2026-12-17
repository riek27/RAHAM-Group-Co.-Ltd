// app/news/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { getNewsContent } from '@/lib/news';
import NewsBoard from '@/components/news/NewsBoard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'News · RAHAM Group',
  description:
    'News and announcements from RAHAM Group — engineering milestones, agriculture programmes, responsible mining and humanitarian logistics across South Sudan.',
  alternates: { canonical: 'https://www.rahamgroupcoltd.com/news' },
};

export default async function NewsPage() {
  const c = await getNewsContent();
  const mailto = `mailto:${c.contact.email}`;

  const dates = c.feed.items.map((a) => Date.parse(a.date)).filter((n) => !Number.isNaN(n));
  const latest = dates.length
    ? new Date(Math.max(...dates)).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })
    : '\u2014';
  const topics = new Set(c.feed.items.map((a) => a.category).filter(Boolean)).size;
  const heroStats = [
    { value: String(c.feed.items.length), label: 'Stories Published' },
    { value: String(topics), label: 'Topics Covered' },
    { value: latest, label: 'Latest Update' },
  ];
  const commitments = c.press.points.filter(Boolean);

  return (
    <main>
      {/* ── HERO ── */}
      <section className="relative min-h-[75vh] flex items-end overflow-hidden bg-primary">
        <div className="absolute inset-0" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.hero.image} alt="" className="w-full h-full object-cover opacity-35" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 md:py-32">
          <Link href="/" className="inline-flex items-center gap-2 text-white/70 hover:text-secondary text-sm font-semibold mb-6 transition-colors">
            <i data-lucide="arrow-left" className="w-4 h-4" /> Back to RAHAM Group
          </Link>
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full mb-6 border border-white/20">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              <span className="text-sm font-medium tracking-wide text-white">{c.hero.badge}</span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.02] mb-3">
              {c.hero.title}<em className="text-secondary italic">{c.hero.titleHighlight}</em>
            </h1>
            <p className="font-heading text-xl md:text-2xl text-white/80 italic mb-6">{c.hero.subtitle}</p>
            <p className="text-base md:text-lg text-white/85 max-w-3xl mb-8 leading-relaxed">{c.hero.intro}</p>
            <div className="flex flex-wrap gap-4 mb-12">
              <a href={mailto} className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl">
                {c.hero.ctaPrimary} <i data-lucide="arrow-right" className="w-5 h-5" />
              </a>
              <a href="#stories" className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition backdrop-blur-sm">
                {c.hero.ctaSecondary}
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-white/20">
              {heroStats.map((s, i) => (
                <div key={i}>
                  <div className="font-heading text-3xl md:text-4xl font-bold text-secondary leading-none">{s.value}</div>
                  <div className="text-[10px] text-white/70 uppercase tracking-wider mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWS FEED ── */}
      <section id="stories" className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">NEWSROOM</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.feed.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.feed.title}<span className="text-secondary italic">{c.feed.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.feed.subtitle}</p>
            <p className="text-[11px] uppercase tracking-widest text-gray-400 font-bold mt-3">
              {c.feed.items.length} stories · {topics} topics
            </p>
          </div>

          <NewsBoard articles={c.feed.items} emptyTitle={c.feed.emptyTitle} emptyBody={c.feed.emptyBody} />
        </div>
      </section>

      {/* ── PRESS BAND ── */}
      <section className="relative py-24 md:py-32 bg-primary text-white grain overflow-hidden scroll-mt-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.press.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-accent/95" />

        <div className="absolute -top-28 -right-28 w-[480px] h-[480px] bg-secondary/[0.08] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] bg-secondary/[0.05] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-8 right-0 font-heading font-bold text-[180px] leading-none text-white/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">PRESS</span>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-14">
            <div className="reveal">
              <span className="inline-flex items-center gap-3 text-secondary text-[11px] uppercase tracking-[0.3em] font-bold">
                <span className="w-8 h-px bg-secondary" />{c.press.label}
              </span>
              <h2 className="font-heading text-4xl md:text-6xl font-bold mt-4 mb-3">
                {c.press.title}<span className="text-secondary italic">{c.press.titleHighlight}</span>
              </h2>
              <div className="w-16 h-1 bg-secondary rounded mb-6" />
              <p className="text-white/85 text-base md:text-lg leading-relaxed mb-8">{c.press.subtitle}</p>

              <div className="grid grid-cols-3 gap-5 pt-6 border-t border-white/15">
                {c.press.stats.map((s, i) => (
                  <div key={i}>
                    <div className="font-heading text-3xl md:text-4xl font-bold text-secondary leading-none">
                      {s.value}{s.suffix ?? ''}
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-white/60 mt-2">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal relative" style={{ '--d': '.15s' } as React.CSSProperties}>
              <div className="relative overflow-hidden rounded-3xl shadow-2xl border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.press.image} alt="RAHAM Group communications" className="w-full h-80 object-cover" loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-2">Group Communications</p>
                  <p className="font-heading text-2xl font-bold text-white">{commitments.length} commitments · one newsroom</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {commitments.map((pt, i) => (
              <div key={i} className="reveal glass rounded-2xl px-5 py-4 hover:border-secondary/40 hover:-translate-y-1 transition-all duration-300 flex items-center gap-3.5" style={{ '--d': `${0.1 + i * 0.08}s` } as React.CSSProperties}>
                <span className="relative w-8 h-8 shrink-0" aria-hidden="true">
                  <span className="absolute inset-0 rounded-full bg-secondary/20" />
                  <span className="absolute inset-[4px] rounded-full bg-secondary flex items-center justify-center shadow-sm">
                    <i data-lucide="check" className="w-4 h-4 text-primary [stroke-width:3]" />
                  </span>
                </span>
                <span className="text-sm text-white/85 leading-snug">{pt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section className="relative py-24 md:py-32 overflow-hidden text-center scroll-mt-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.cta.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 reveal">
          <span className="text-secondary text-xs uppercase tracking-[0.25em] font-bold">RAHAM Group Newsroom</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mt-3 mb-5">
            {c.cta.title}<span className="text-secondary italic">{c.cta.titleHighlight}</span>
          </h2>
          <p className="text-white/80 max-w-xl mx-auto mb-10 text-base md:text-lg">{c.cta.body}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={mailto} className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl">
              <i data-lucide="mail" className="w-5 h-5" /> {c.cta.ctaLabel}
            </a>
            <a href={`tel:${c.contact.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white text-white font-semibold px-7 py-3.5 rounded-xl transition">
              <i data-lucide="phone" className="w-5 h-5" /> {c.contact.phone}
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/60">
            {c.contact.address && (
              <span className="inline-flex items-center gap-2">
                <i data-lucide="map-pin" className="w-4 h-4" /> {c.contact.address}
              </span>
            )}
            <span className="inline-flex items-center gap-2">
              <i data-lucide="mail" className="w-4 h-4" /> {c.contact.email}
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}