// app/services/page.tsx
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { getServicesContent } from '@/lib/services';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Our Services · RAHAM Group',
  description:
    'RAHAM Group services — engineering & construction, humanitarian procurement & logistics, agriculture & food security, and mining & investment in South Sudan.',
  alternates: { canonical: 'https://www.rahamgroupcoltd.com/services' },
};

const d = (v: string) => ({ '--d': v } as CSSProperties);
const pad = (n: number) => String(n).padStart(2, '0');

export default async function ServicesPage() {
  const c = await getServicesContent();
  const mailto = `mailto:${c.contact.email}`;
  const cats = [
    { key: 'engineering', data: c.engineering },
    { key: 'humanitarian', data: c.humanitarian },
    { key: 'agriculture', data: c.agriculture },
    { key: 'mining', data: c.mining },
  ] as const;
  const total = cats.reduce((n, cat) => n + cat.data.items.length, 0);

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
              {total} services · {cats.length} sectors
            </span>
            {cats.map(({ key, data }) => (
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

      {/* ── CATEGORY SECTIONS ── */}
      {cats.map(({ key, data }, ci) => (
        <section key={key} id={key} className={`py-20 md:py-28 scroll-mt-24 relative overflow-hidden ${ci % 2 ? 'bg-light' : 'bg-white'}`}>
          <div className={`absolute -top-24 ${ci % 2 ? '-left-24' : '-right-24'} w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none`} aria-hidden="true" />
          <span className={`absolute top-6 ${ci % 2 ? 'left-0' : 'right-0'} font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block`} aria-hidden="true">
            {data.watermark}
          </span>
          <div className="max-w-7xl mx-auto px-6 relative">
            <div className="text-center max-w-3xl mx-auto mb-16 reveal">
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

            <div className="space-y-16 md:space-y-24">
              {data.items.map((s, si) => {
                const ticks = s.ticks.filter(Boolean);
                return (
                  <div key={si} className="reveal grid lg:grid-cols-2 gap-10 lg:gap-16 items-center" style={d(`${si * 0.08}s`)}>
                    {/* Image */}
                    <div className={`relative ${si % 2 ? 'lg:order-2' : ''}`}>
                      <div className={`abt-dots absolute ${si % 2 ? '-bottom-6 -right-6' : '-top-6 -left-6'} w-40 h-40 rounded-2xl`} aria-hidden="true" />
                      <div className="relative z-10 overflow-hidden rounded-[2rem] shadow-2xl group/svc border border-gray-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={s.image} alt={s.title} className="w-full h-[300px] md:h-[420px] object-cover transition-transform duration-700 group-hover/svc:scale-105" loading="lazy" decoding="async" />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent pointer-events-none" />
                        <span className="absolute top-5 left-5 w-12 h-12 rounded-xl bg-primary/90 text-secondary flex items-center justify-center border border-white/10 shadow-lg">
                          <i data-lucide={s.icon} className="w-6 h-6" />
                        </span>
                        <span className="absolute top-5 right-5 font-heading text-sm font-bold text-white bg-white/10 border border-white/20 backdrop-blur px-3.5 py-1.5 rounded-full">
                          {pad(si + 1)} <span className="text-white/50">/ {pad(data.items.length)}</span>
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className={si % 2 ? 'lg:order-1' : ''}>
                      <span className="text-[10px] uppercase tracking-[0.25em] text-goldDeep font-bold">Service {pad(si + 1)}</span>
                      <h3 className="font-heading text-2xl md:text-4xl font-bold text-primary mt-2 mb-4 leading-tight">{s.title}</h3>
                      <div className="w-12 h-1 bg-secondary rounded mb-5" />
                      <p className="text-gray-600 leading-relaxed mb-6">{s.desc}</p>

                      {ticks.length > 0 && (
                        <>
                          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-2.5">What we cover</p>
                          <ul className="space-y-2 mb-6">
                            {ticks.map((tk, x) => (
                              <li key={x}
                                className={`group/tick flex items-center gap-3 rounded-xl border border-gray-100 px-3.5 py-2.5 hover:border-secondary/50 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 ${ci % 2 ? 'bg-white' : 'bg-light/70'}`}>
                                <span className="relative w-6 h-6 shrink-0" aria-hidden="true">
                                  <span className="absolute inset-0 rounded-full bg-secondary/15 group-hover/tick:bg-secondary/30 transition-colors duration-300" />
                                  <span className="absolute inset-[3px] rounded-full bg-secondary flex items-center justify-center shadow-sm group-hover/tick:scale-110 transition-transform duration-300">
                                    <i data-lucide="check" className="w-3 h-3 text-primary [stroke-width:3]" />
                                  </span>
                                </span>
                                <span className="text-[13px] text-gray-600 leading-snug group-hover/tick:text-primary transition-colors duration-300">{tk}</span>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}

                      {s.closing && (
                        <p className="text-gray-500 text-sm leading-relaxed italic border-l-2 border-secondary pl-4">{s.closing}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* ── DELIVERY BAND ── */}
      <section className="relative py-24 md:py-32 bg-primary text-white grain overflow-hidden scroll-mt-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.delivery.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-accent/95" />

        <div className="absolute -top-28 -right-28 w-[480px] h-[480px] bg-secondary/[0.08] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] bg-secondary/[0.05] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-8 right-0 font-heading font-bold text-[180px] leading-none text-white/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">DELIVER</span>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
            <div className="reveal">
              <span className="inline-flex items-center gap-3 text-secondary text-[11px] uppercase tracking-[0.3em] font-bold">
                <span className="w-8 h-px bg-secondary" />{c.delivery.label}
              </span>
              <h2 className="font-heading text-4xl md:text-6xl font-bold mt-4 mb-3">
                {c.delivery.title}<span className="text-secondary italic">{c.delivery.titleHighlight}</span>
              </h2>
              <div className="w-16 h-1 bg-secondary rounded mb-6" />
              <p className="text-white/85 text-base md:text-lg leading-relaxed mb-8">{c.delivery.subtitle}</p>

              <div className="grid grid-cols-3 gap-5 pt-6 border-t border-white/15">
                {c.delivery.stats.map((s, i) => (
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
                <img src={c.delivery.image} alt="RAHAM Group project delivery" className="w-full h-80 object-cover" loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-2">The RAHAM Standard</p>
                  <p className="font-heading text-2xl font-bold text-white">{c.delivery.steps.length} stages · one accountable team</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {c.delivery.steps.map((step, i) => (
              <div key={i} className="reveal glass rounded-2xl p-6 hover:border-secondary/40 hover:-translate-y-1 transition-all duration-300 flex items-start gap-4" style={d(`${0.1 + i * 0.08}s`)}>
                <span className="shrink-0 w-14 h-14 rounded-xl bg-secondary/20 border border-white/15 flex items-center justify-center font-heading text-xl font-bold text-secondary">
                  {step.num}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-lg font-bold text-white mb-1">{step.title}</h3>
                  <p className="text-sm text-secondary font-semibold mb-2">{step.tag}</p>
                  <p className="text-sm text-white/75 leading-relaxed">{step.desc}</p>
                </div>
                <span className="shrink-0 w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <i data-lucide={step.icon} className="w-4 h-4 text-secondary" />
                </span>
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
          <span className="text-secondary text-xs uppercase tracking-[0.25em] font-bold">RAHAM Group Services</span>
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