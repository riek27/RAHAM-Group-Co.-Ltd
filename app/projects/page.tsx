// app/projects/page.tsx
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { getProjectsContent } from '@/lib/projects';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Projects · RAHAM Group',
  description:
    'RAHAM Group project portfolio — engineering & construction, humanitarian logistics, agriculture and responsible mining projects across South Sudan.',
  alternates: { canonical: 'https://www.rahamgroupcoltd.com/projects' },
};

const d = (v: string) => ({ '--d': v } as CSSProperties);
const pct = (v: string) => Math.max(0, Math.min(100, Number(v) || 0));

const statusTone = (s: string) => {
  const v = s.toLowerCase();
  if (v.includes('complete') || v.includes('delivered')) return { dot: 'bg-emerald-400', pulse: false };
  if (v.includes('ongoing') || v.includes('progress') || v.includes('active')) return { dot: 'bg-amber-400', pulse: true };
  return { dot: 'bg-sky-400', pulse: false };
};

export default async function ProjectsPage() {
  const c = await getProjectsContent();
  const mailto = `mailto:${c.contact.email}`;
  const sectors = [
    { key: 'engineering', data: c.engineering },
    { key: 'humanitarian', data: c.humanitarian },
    { key: 'agriculture', data: c.agriculture },
    { key: 'mining', data: c.mining },
  ] as const;
  const total = sectors.reduce((n, s) => n + s.data.items.length, 0);

  return (
    <main>
      {/* ── HERO ── */}
      <section className="relative min-h-[80vh] flex items-end overflow-hidden bg-primary">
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
              <a href="#engineering" className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition backdrop-blur-sm">
                {c.hero.ctaSecondary}
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/20">
              {c.hero.stats.map((s, i) => (
                <div key={i}>
                  <div className="font-heading text-3xl md:text-4xl font-bold text-secondary leading-none">
                    {s.value}{s.suffix ?? ''}
                  </div>
                  <div className="text-[10px] text-white/70 uppercase tracking-wider mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTOR QUICK NAV ── */}
      <section className="bg-white border-b border-gray-100 py-6 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-[11px] uppercase tracking-widest text-gray-400 font-bold mr-2">
              {total} projects · {sectors.length} sectors
            </span>
            {sectors.map(({ key, data }) => (
              <a key={key} href={`#${key}`}
                className="inline-flex items-center gap-2.5 rounded-full border border-gray-200 bg-light/60 px-5 py-2.5 text-sm font-semibold text-primary hover:border-secondary hover:bg-secondary/10 hover:-translate-y-0.5 transition-all duration-300">
                <i data-lucide={data.icon} className="w-4 h-4 text-secondaryDark" />
                {data.label}
                <span className="text-[10px] font-bold bg-secondary/15 text-secondaryDark rounded-full px-2 py-0.5">{data.items.length}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTOR SECTIONS ── */}
      {sectors.map(({ key, data }, ci) => (
        <section key={key} id={key} className={`py-20 md:py-28 scroll-mt-24 relative overflow-hidden ${ci % 2 ? 'bg-light' : 'bg-white'}`}>
          <div className={`absolute -top-24 ${ci % 2 ? '-left-24' : '-right-24'} w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none`} aria-hidden="true" />
          <span className={`absolute top-6 ${ci % 2 ? 'left-0' : 'right-0'} font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block`} aria-hidden="true">
            {data.watermark}
          </span>
          <div className="max-w-7xl mx-auto px-6 relative">
            <div className="text-center max-w-3xl mx-auto mb-14 reveal">
              <span className="w-14 h-14 rounded-2xl bg-primary text-secondary flex items-center justify-center mx-auto mb-5 shadow-lg">
                <i data-lucide={data.icon} className="w-6 h-6" />
              </span>
              <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
                <span className="w-8 h-px bg-secondary/60" />{data.label}<span className="w-8 h-px bg-secondary/60" />
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
                {data.title}<span className="text-secondary italic">{data.titleHighlight}</span>
              </h2>
              <div className="w-16 h-1 bg-secondary rounded mx-auto" />
              <p className="text-gray-600 mt-5">{data.subtitle}</p>
            </div>

            <div className="space-y-10 md:space-y-14">
              {data.items.map((p, si) => {
                const tone = statusTone(p.status);
                const progress = pct(p.progress);
                const flipped = si % 2 === 1;
                const points = p.points.filter(Boolean);
                const tags = p.tags.filter(Boolean);
                return (
                  <article key={si} style={d(`${si * 0.1}s`)}
                    className={`reveal group/card bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:border-secondary/50 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden grid ${flipped ? 'lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1.05fr)]' : 'lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.35fr)]'}`}>
                    {/* Image */}
                    <div className={`relative h-64 md:h-80 lg:h-auto overflow-hidden ${flipped ? 'lg:order-2' : ''}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105" loading="lazy" decoding="async" />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-primary/10 pointer-events-none" />
                      {p.status && (
                        <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-primary/70 backdrop-blur border border-white/15 px-3.5 py-1.5 text-[11px] font-bold text-white">
                          <span className={`w-2 h-2 rounded-full ${tone.dot} ${tone.pulse ? 'animate-pulse' : ''}`} />
                          {p.status}
                        </span>
                      )}
                      {p.year && (
                        <span className="absolute top-5 right-5 font-heading text-sm font-bold text-white bg-white/10 border border-white/20 backdrop-blur px-3.5 py-1.5 rounded-full">
                          {p.year}
                        </span>
                      )}
                      {p.location && (
                        <span className="absolute bottom-5 left-5 right-5 inline-flex items-center gap-1.5 text-white text-xs font-semibold drop-shadow">
                          <i data-lucide="map-pin" className="w-3.5 h-3.5 text-secondary" /> {p.location}
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className={`p-6 md:p-8 flex flex-col ${flipped ? 'lg:order-1' : ''}`}>
                      {p.client && (
                        <span className="text-[10px] uppercase tracking-[0.25em] text-goldDeep font-bold mb-2">{p.client}</span>
                      )}
                      <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary leading-tight">{p.title}</h3>
                      <div className="w-12 h-1 bg-secondary rounded mt-3 mb-4" />
                      <p className="text-gray-600 text-sm md:text-[15px] leading-relaxed mb-5">{p.desc}</p>

                      {points.length > 0 && (
                        <ul className="space-y-1.5 mb-5">
                          {points.map((pt, x) => (
                            <li key={x}
                              className="group/tick flex items-center gap-3 rounded-xl border border-gray-100 bg-light/70 px-3.5 py-2 hover:border-secondary/50 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                              <span className="relative w-6 h-6 shrink-0" aria-hidden="true">
                                <span className="absolute inset-0 rounded-full bg-secondary/15 group-hover/tick:bg-secondary/30 transition-colors duration-300" />
                                <span className="absolute inset-[3px] rounded-full bg-secondary flex items-center justify-center shadow-sm group-hover/tick:scale-110 transition-transform duration-300">
                                  <i data-lucide="check" className="w-3 h-3 text-primary [stroke-width:3]" />
                                </span>
                              </span>
                              <span className="text-[13px] text-gray-600 leading-snug group-hover/tick:text-primary transition-colors duration-300">{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {p.stats.length > 0 && (
                        <div className="grid grid-cols-3 border-y border-gray-100 divide-x divide-gray-100 mb-5">
                          {p.stats.map((s, x) => (
                            <div key={x} className={`py-3 ${x === 0 ? 'pr-3' : 'px-3'}`}>
                              <div className="font-heading text-lg md:text-xl font-bold text-primary leading-none">
                                {s.value}<span className="text-secondaryDark">{s.suffix ?? ''}</span>
                              </div>
                              <div className="text-[9px] uppercase tracking-wider text-gray-400 mt-1.5">{s.label}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mt-auto">
                        {tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {tags.map((tg, x) => (
                              <span key={x} className="text-[11px] bg-light border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full">{tg}</span>
                            ))}
                          </div>
                        )}
                        <div className="flex items-center justify-between text-[10px] uppercase tracking-widest font-bold mb-1.5">
                          <span className="text-gray-400">Delivery progress</span>
                          <span className="text-primary">{progress}%</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-gradient-to-r from-secondary to-secondaryDark transition-all duration-700" style={{ width: `${progress}%` }} />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* ── DELIVERY RECORD BAND ── */}
      <section className="relative py-24 md:py-32 bg-primary text-white grain overflow-hidden scroll-mt-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.impact.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-accent/95" />

        <div className="absolute -top-28 -right-28 w-[480px] h-[480px] bg-secondary/[0.08] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] bg-secondary/[0.05] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-8 right-0 font-heading font-bold text-[180px] leading-none text-white/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">RECORD</span>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-14">
            <div className="reveal">
              <span className="inline-flex items-center gap-3 text-secondary text-[11px] uppercase tracking-[0.3em] font-bold">
                <span className="w-8 h-px bg-secondary" />{c.impact.label}
              </span>
              <h2 className="font-heading text-4xl md:text-6xl font-bold mt-4 mb-3">
                {c.impact.title}<span className="text-secondary italic">{c.impact.titleHighlight}</span>
              </h2>
              <div className="w-16 h-1 bg-secondary rounded mb-6" />
              <p className="text-white/85 text-base md:text-lg leading-relaxed mb-8">{c.impact.subtitle}</p>

              <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-white/15">
                {c.impact.stats.map((s, i) => (
                  <div key={i}>
                    <div className="font-heading text-3xl md:text-4xl font-bold text-secondary leading-none">
                      {s.value}{s.suffix ?? ''}
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-white/60 mt-2">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal relative" style={d('.15s')}>
              <div className="relative overflow-hidden rounded-3xl shadow-2xl border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.impact.image} alt="RAHAM Group project delivery on site" className="w-full h-80 object-cover" loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-2">Verified on site</p>
                  <p className="font-heading text-2xl font-bold text-white">Audited milestones · signed handovers</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {c.impact.points.filter(Boolean).map((pt, i) => (
              <div key={i} className="reveal glass rounded-2xl px-5 py-4 hover:border-secondary/40 hover:-translate-y-1 transition-all duration-300 flex items-center gap-3.5" style={d(`${0.1 + i * 0.08}s`)}>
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
          <span className="text-secondary text-xs uppercase tracking-[0.25em] font-bold">RAHAM Group Projects</span>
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