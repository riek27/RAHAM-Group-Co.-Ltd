// app/subsidiaries/mocha-enterprises/page.tsx
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { getMochaContent } from '@/lib/mocha';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Mocha Enterprises · RAHAM Group',
  description:
    'Mocha Enterprises Co. Ltd — import/export services, trade facilitation and investment matchmaking across East Africa. Part of RAHAM Group.',
  alternates: { canonical: 'https://www.rahamgroupcoltd.com/subsidiaries/mocha-enterprises' },
};

const d = (v: string) => ({ '--d': v } as CSSProperties);

export default async function MochaPage() {
  const c = await getMochaContent();
  const mailto = `mailto:${c.contact.email}`;

  return (
    <main>
      {/* ── HERO: MOCHA ── */}
      <section className="relative min-h-[85vh] flex items-end overflow-hidden bg-primary">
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

            {/* ── MOCHA LOGO ── */}
            <div className="mb-8 flex flex-wrap items-center gap-4 sm:gap-5 w-fit max-w-full">
              <div className="relative shrink-0 group">
                <span
                  className="absolute -inset-2 bg-secondary/35 rounded-2xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative w-48 sm:w-56 h-14 sm:h-16 rounded-xl bg-white p-1.5 shadow-2xl ring-2 ring-secondary/70 group-hover:ring-secondary transition-all duration-300 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/uploads/2026-12/lumoramocha.jpeg"
                    alt="Mocha logo"
                    className="absolute inset-0 w-full h-full object-cover object-center scale-[1.18]"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <span
                  className="absolute -bottom-1.5 -right-1.5 z-10 w-5 h-5 rounded-full bg-secondary border-2 border-primary shadow-lg flex items-center justify-center"
                  aria-hidden="true"
                >
                  <i data-lucide="check" className="w-3 h-3 text-primary" />
                </span>
              </div>

              <div className="hidden sm:flex flex-col justify-center border-l border-white/20 pl-4 sm:pl-5">
                <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-secondary font-bold">
                  Part of RAHAM Group
                </span>
                <span className="text-xs md:text-sm text-white/75 tracking-wide mt-1">
                  Excellence · Integrity · Impact
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full mb-6 border border-white/20">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              <span className="text-sm font-medium tracking-wide">{c.hero.badge}</span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.02] mb-3">
              {c.hero.title}<em className="text-secondary not-italic italic">{c.hero.titleHighlight}</em>
            </h1>
            <p className="font-heading text-2xl md:text-3xl text-white/80 italic mb-6">{c.hero.subtitle}</p>
            <p className="text-base md:text-lg text-white/85 max-w-3xl mb-8 leading-relaxed">{c.hero.intro}</p>
            <div className="flex flex-wrap gap-4 mb-12">
              <a href={mailto} className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl">
                {c.hero.ctaPrimary} <i data-lucide="arrow-right" className="w-5 h-5" />
              </a>
              <a href="#services" className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition backdrop-blur-sm">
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

      {/* ── ABOUT ── */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden scroll-mt-24">
        <div className="absolute -top-28 -right-28 w-[480px] h-[480px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-8 right-0 font-heading font-bold text-[170px] leading-none text-primary/[0.035] select-none pointer-events-none hidden xl:block" aria-hidden="true">MOCHA</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="reveal relative pb-14 lg:pr-8">
              <div className="abt-dots absolute -top-7 -left-7 w-44 h-44 rounded-2xl" aria-hidden="true" />
              <div className="abt-frame relative">
                <div className="overflow-hidden rounded-[2rem] shadow-2xl group/abt relative z-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.about.image} alt="Mocha Enterprises operations" className="w-full h-[420px] md:h-[560px] object-cover transition-transform duration-700 group-hover/abt:scale-105" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="abt-float absolute -right-2 md:-right-6 bottom-16 md:bottom-24 z-20 bg-primary text-white p-5 md:p-6 rounded-2xl shadow-xl border border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-4xl md:text-5xl font-bold text-secondary leading-none">M</span>
                    <span className="text-xs md:text-sm leading-tight text-white/85">Part of<br /><span className="text-secondary font-semibold">RAHAM Group</span></span>
                  </div>
                </div>
                <div className="hidden md:grid absolute -top-10 -right-8 z-30 w-28 h-28 place-items-center bg-white/90 backdrop-blur rounded-full shadow-lg border border-secondary/30">
                  <svg viewBox="0 0 100 100" className="abt-spin absolute inset-0 w-full h-full" aria-hidden="true">
                    <defs>
                      <path id="mochaCirclePath" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                    </defs>
                    <text fill="#8F7335" fontSize="7.5" letterSpacing="2" fontWeight="600" style={{ fontFamily: "'Inter',sans-serif" }}>
                      <textPath href="#mochaCirclePath">TRADE · INVESTMENT · EAST AFRICA · </textPath>
                    </text>
                  </svg>
                  <span className="w-11 h-11 bg-secondary rounded-full flex items-center justify-center shadow-inner">
                    <i data-lucide="ship" className="w-5 h-5 text-primary" />
                  </span>
                </div>
              </div>
            </div>
            <div className="reveal" style={d('.15s')}>
              <span className="inline-flex items-center gap-3 text-goldDeep font-semibold text-sm uppercase tracking-widest">
                <span className="w-8 h-px bg-secondary" /> {c.about.label}
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-5 leading-tight">
                {c.about.title}<em className="text-secondary not-italic font-heading italic">{c.about.titleHighlight}</em>
              </h2>
              <div className="w-16 h-1 bg-secondary rounded mb-6" />
              <p className="abt-lead text-gray-600 leading-relaxed mb-4 text-base md:text-lg">{c.about.body1}</p>
              <p className="text-gray-600 leading-relaxed mb-4">{c.about.body2}</p>
              <p className="text-gray-600 leading-relaxed mb-6">{c.about.body3}</p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {c.about.checks.filter(Boolean).map((k, i) => (
                  <div key={i} className="flex items-center gap-2.5 bg-light/80 rounded-lg px-3 py-2.5 border border-gray-100 hover:border-secondary/40 transition-colors">
                    <span className="w-6 h-6 rounded-md bg-secondary/10 flex items-center justify-center shrink-0">
                      <i data-lucide="check" className="w-3.5 h-3.5 text-secondaryDark" />
                    </span>
                    <span className="text-xs text-gray-600">{k}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCT CATEGORIES ── */}
      <section className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">PRODUCTS</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.products.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.products.title}<span className="text-secondary italic">{c.products.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.products.subtitle}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {c.products.items.map((p, i) => (
              <a key={i} href={mailto} className="reveal group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-secondary/50 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col md:flex-row" style={d(`${i * 0.1}s`)}>
                <div className="relative md:w-48 h-48 md:h-auto overflow-hidden shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-primary/60 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-primary/90 text-secondary flex items-center justify-center border border-white/10">
                    <i data-lucide={p.icon} className="w-5 h-5" />
                  </span>
                </div>
                <div className="p-6 md:p-7 flex-1 flex flex-col">
                  <h3 className="font-heading text-xl font-bold text-primary mb-2">{p.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {p.examples.filter(Boolean).map((e, x) => (
                      <span key={x} className="text-[11px] bg-light border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full group-hover:border-secondary/30 transition-colors">{e}</span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPORT/EXPORT PROCESS ── */}
      <section className="py-20 md:py-28 bg-white scroll-mt-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.process.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.process.title}<span className="text-secondary italic">{c.process.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.process.subtitle}</p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-secondary to-transparent" aria-hidden="true" />
            {c.process.items.map((step, i) => (
              <div key={i} className="reveal group/ap bg-white p-7 rounded-2xl shadow-sm border border-gray-100 relative hover:border-secondary/40 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col" style={d(`${i * 0.1}s`)}>
                <div className="w-14 h-14 bg-primary text-secondary rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-light relative z-10">
                  <span className="font-heading text-xl font-bold">{step.num}</span>
                </div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-goldDeep font-bold mb-1.5 text-center">Step {step.num}</p>
                <h3 className="font-heading text-lg font-bold text-primary mb-2 text-center">{step.title}</h3>
                <p className="text-sm text-gray-500 mb-5 text-center">{step.desc}</p>
                <ul className="space-y-1.5 text-xs text-gray-500 mt-auto">
                  {step.points.filter(Boolean).map((p, x) => (
                    <li key={x} className="flex gap-2"><span className="text-secondary">✦</span> {p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRADE LANES (featured band) ── */}
      <section className="relative py-24 md:py-32 bg-primary text-white grain overflow-hidden scroll-mt-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.tradeLanes.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-accent" />

        <div className="absolute -top-28 -right-28 w-[480px] h-[480px] bg-secondary/[0.08] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] bg-secondary/[0.05] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-8 right-0 font-heading font-bold text-[180px] leading-none text-white/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">ROUTES</span>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
            <div className="reveal">
              <span className="inline-flex items-center gap-3 text-secondary text-[11px] uppercase tracking-[0.3em] font-bold">
                <span className="w-8 h-px bg-secondary" />{c.tradeLanes.label}
              </span>
              <h2 className="font-heading text-4xl md:text-6xl font-bold mt-4 mb-3">
                {c.tradeLanes.title}<span className="text-secondary italic">{c.tradeLanes.titleHighlight}</span>
              </h2>
              <div className="w-16 h-1 bg-secondary rounded mb-6" />
              <p className="text-white/85 text-base md:text-lg leading-relaxed mb-8">{c.tradeLanes.subtitle}</p>

              <div className="grid grid-cols-3 gap-5 pt-6 border-t border-white/15">
                {c.tradeLanes.stats.map((s, i) => (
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
                <img src={c.tradeLanes.image} alt="East African trade corridors" className="w-full h-80 object-cover" loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-2">Active Corridors</p>
                  <p className="font-heading text-2xl font-bold text-white">{c.tradeLanes.lanes.length} routes · 3 countries · 1 standard</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {c.tradeLanes.lanes.map((lane, i) => (
              <div key={i} className="reveal glass rounded-2xl p-6 hover:border-secondary/40 hover:-translate-y-1 transition-all duration-300 flex items-start gap-4" style={d(`${0.1 + i * 0.08}s`)}>
                <span className="shrink-0 w-14 h-14 rounded-xl bg-secondary/20 border border-white/15 flex items-center justify-center text-2xl">
                  {lane.flag1}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-lg font-bold text-white mb-1">{lane.name}</h3>
                  <p className="text-sm text-secondary font-semibold mb-2">{lane.route}</p>
                  <p className="text-sm text-white/75 leading-relaxed">{lane.desc}</p>
                </div>
                <span className="shrink-0 w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xl">
                  {lane.flag2}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INVESTMENT OPPORTUNITIES ── */}
      <section id="investment" className="py-20 md:py-28 bg-white scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-28 -right-28 w-[460px] h-[460px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">INVEST</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.investment.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.investment.title}<span className="text-secondary italic">{c.investment.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto mb-6" />
            <p className="text-gray-600">{c.investment.subtitle}</p>
            <p className="text-gray-500 mt-5 max-w-2xl mx-auto text-sm leading-relaxed">{c.investment.body}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {c.investment.items.map((opp, i) => (
              <article key={i} className="reveal group bg-light rounded-3xl overflow-hidden border border-gray-100 hover:border-secondary/50 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col" style={d(`${i * 0.1}s`)}>
                <div className="relative h-56 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={opp.image} alt={opp.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/20 to-transparent pointer-events-none" />
                  <span className="absolute top-5 left-5 w-12 h-12 rounded-xl bg-secondary text-primary flex items-center justify-center shadow-lg">
                    <i data-lucide={opp.icon} className="w-6 h-6" />
                  </span>
                  <h3 className="absolute bottom-5 left-5 right-5 font-heading text-2xl font-bold text-white drop-shadow-lg">{opp.title}</h3>
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <p className="text-sm text-gray-600 leading-relaxed mb-5">{opp.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {opp.tags.filter(Boolean).map((t, x) => (
                      <span key={x} className="text-[11px] bg-white border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full">{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="reveal mt-10 flex justify-center" style={d('.4s')}>
            <a href={mailto} className="btn-shine pulse-btn inline-flex items-center gap-2 bg-primary hover:bg-accent text-white font-bold px-8 py-4 rounded-xl transition shadow-lg">
              <i data-lucide="handshake" className="w-5 h-5" /> {c.investment.cta}
            </a>
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section className="relative py-24 md:py-32 overflow-hidden text-center scroll-mt-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.cta.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/88" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 reveal">
          <span className="text-secondary text-xs uppercase tracking-[0.25em] font-bold">Mocha Enterprises</span>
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
          <p className="mt-6 text-sm text-white/60">{c.contact.email}</p>
        </div>
      </section>
    </main>
  );
}