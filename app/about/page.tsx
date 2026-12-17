// app/about/page.tsx
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { getAboutContent } from '@/lib/about';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'About RAHAM Group · A Diversified African Holding Company',
  description:
    'RAHAM Group Co. Ltd is a diversified holding group with five strategic subsidiaries operating across engineering, humanitarian supply, trade, agriculture and mining in South Sudan, Rwanda and Kenya.',
  alternates: { canonical: 'https://www.rahamgroupcoltd.com/about' },
};

const d = (val: string) => ({ '--d': val } as CSSProperties);

export default async function AboutPage() {
  const c = await getAboutContent();

  return (
    <main>
      {/* ── HERO ── */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-primary scroll-mt-24">
        <div className="absolute inset-0" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.hero.image} alt="" className="w-full h-full object-cover opacity-35" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6 py-20 md:py-28 w-full">
          <div className="max-w-3xl text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full mb-6 border border-white/20">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              <span className="text-sm font-medium tracking-wide">{c.hero.label}</span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] mb-5">
              {c.hero.title}<span className="text-secondary">{c.hero.titleHighlight}</span>
            </h1>
            <p className="text-base md:text-lg text-white/90 max-w-xl mb-8 leading-relaxed">{c.hero.subtitle}</p>
            <div className="flex flex-wrap gap-4">
              <a href="#subsidiaries" className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl">
                {c.hero.ctaPrimary} <i data-lucide="arrow-right" className="w-5 h-5" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition backdrop-blur-sm">
                {c.hero.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden scroll-mt-24">
        <div className="absolute -top-28 -right-28 w-[480px] h-[480px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-8 right-0 font-heading font-bold text-[170px] leading-none text-primary/[0.035] select-none pointer-events-none hidden xl:block" aria-hidden="true">ABOUT</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="reveal relative pb-14 lg:pr-8">
              <div className="abt-dots absolute -top-7 -left-7 w-44 h-44 rounded-2xl" aria-hidden="true" />
              <div className="abt-frame relative">
                <div className="overflow-hidden rounded-[2rem] shadow-2xl group/abt relative z-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.overview.image} alt="RAHAM Group overview" className="w-full h-[420px] md:h-[560px] object-cover transition-transform duration-700 group-hover/abt:scale-105" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="abt-float absolute -right-2 md:-right-6 bottom-16 md:bottom-24 z-20 bg-primary text-white p-5 md:p-6 rounded-2xl shadow-xl border border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-4xl md:text-5xl font-bold text-secondary leading-none">{c.overview.stats.length}</span>
                    <span className="text-xs md:text-sm leading-tight text-white/85">Companies<br /><span className="text-secondary font-semibold">One Holding</span></span>
                  </div>
                </div>
                <div className="hidden md:grid absolute -top-10 -right-8 z-30 w-28 h-28 place-items-center bg-white/90 backdrop-blur rounded-full shadow-lg border border-secondary/30">
                  <svg viewBox="0 0 100 100" className="abt-spin absolute inset-0 w-full h-full" aria-hidden="true">
                    <defs><path id="aboutCirclePath" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" /></defs>
                    <text fill="#8F7335" fontSize="7.5" letterSpacing="2" fontWeight="600" style={{ fontFamily: "'Inter',sans-serif" }}>
                      <textPath href="#aboutCirclePath">DIVERSIFIED · AFRICAN · HOLDING · GROUP · </textPath>
                    </text>
                  </svg>
                  <span className="w-11 h-11 bg-secondary rounded-full flex items-center justify-center shadow-inner">
                    <i data-lucide="landmark" className="w-5 h-5 text-primary" />
                  </span>
                </div>
              </div>
            </div>

            <div className="reveal" style={d('.15s')}>
              <span className="inline-flex items-center gap-3 text-goldDeep font-semibold text-sm uppercase tracking-widest">
                <span className="w-8 h-px bg-secondary" /> {c.overview.label}
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-5 leading-tight">
                {c.overview.title}<em className="text-secondary not-italic font-heading italic">{c.overview.titleHighlight}</em>
              </h2>
              <div className="w-16 h-1 bg-secondary rounded mb-6" />
              <p className="abt-lead text-gray-600 leading-relaxed mb-4 text-base md:text-lg">{c.overview.body1}</p>
              <p className="text-gray-600 leading-relaxed mb-6">{c.overview.body2}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gray-100">
                {c.overview.stats.map((s, i) => (
                  <div key={i}>
                    <div className="font-heading text-3xl font-bold text-secondaryDark leading-none">
                      {s.value}{s.suffix && <span className="text-secondary">{s.suffix}</span>}
                    </div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider mt-1.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HISTORY & FOUNDATION ── */}
      <section className="py-20 md:py-28 bg-light relative overflow-hidden scroll-mt-24">
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">JOURNEY</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.history.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.history.title}<span className="text-secondary italic">{c.history.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.history.intro}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {c.history.timeline.map((t, i) => (
              <div key={i} className="card-lift reveal bg-white rounded-2xl p-6 border border-gray-100 flex gap-4" style={d(`${i * 0.1}s`)}>
                <span className="w-12 h-12 rounded-xl bg-primary text-secondary font-heading text-lg font-bold flex items-center justify-center shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-widest text-secondaryDark font-bold mb-1.5">{t.year}</p>
                  <h3 className="font-heading text-lg font-bold text-primary mb-1.5">{t.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {c.history.disclaimer && (
            <p className="mt-10 text-center text-xs text-gray-400 italic reveal">
              <i data-lucide="circle-info" className="w-3.5 h-3.5 inline-block mr-1 -mt-0.5" aria-hidden="true" /> {c.history.disclaimer}
            </p>
          )}
        </div>
      </section>

      {/* ── VISION & MISSION ── */}
      <section className="py-20 md:py-28 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.visionMission.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="abt-vm reveal bg-light rounded-3xl p-8 md:p-9 border border-gray-100 relative overflow-hidden group">
              <i data-lucide="eye" className="absolute -bottom-7 -right-7 w-40 h-40 text-primary/[0.05] rotate-12 pointer-events-none" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 text-goldDeep text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                <span className="w-6 h-px bg-secondary" /> Where We&apos;re Going
              </span>
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary transition-colors">
                <i data-lucide="eye" className="w-6 h-6 text-secondaryDark group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-3">{c.visionMission.visionTitle}</h3>
              <p className="text-gray-600 leading-relaxed">{c.visionMission.visionBody}</p>
            </div>

            <div className="abt-vm reveal bg-primary rounded-3xl p-8 md:p-9 relative overflow-hidden grain group" style={d('.15s')}>
              <i data-lucide="compass" className="absolute -bottom-7 -right-7 w-40 h-40 text-white/[0.06] rotate-12 pointer-events-none" aria-hidden="true" />
              <span className="relative z-10 inline-flex items-center gap-2 text-secondary text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                <span className="w-6 h-px bg-secondary" /> How We Get There
              </span>
              <div className="relative z-10 w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mb-4 group-hover:bg-secondary transition-colors">
                <i data-lucide="compass" className="w-6 h-6 text-secondary group-hover:text-primary transition-colors" />
              </div>
              <h3 className="relative z-10 font-heading text-2xl md:text-3xl font-bold text-white mb-3">{c.visionMission.missionTitle}</h3>
              <p className="relative z-10 text-white/75 leading-relaxed">{c.visionMission.missionBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE VALUES ── */}
      <section className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-28 -right-28 w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.values.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.values.title}<span className="text-secondary italic">{c.values.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {c.values.items.map((v, i) => (
              <div key={i} className="abt-value reveal group bg-white rounded-2xl p-6 text-center border border-gray-100 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300" style={d(`${i * 0.08}s`)}>
                <span className="absolute top-2 right-4 font-heading text-4xl font-bold text-primary/5 select-none" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary group-hover:text-primary transition-colors">
                  <i data-lucide={v.icon} className="w-6 h-6" />
                </span>
                <h3 className="font-heading text-lg font-bold text-primary mb-1.5">{v.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR SUBSIDIARIES ── */}
      <section id="subsidiaries" className="py-20 md:py-28 bg-white scroll-mt-24 relative overflow-hidden">
        <div className="absolute -bottom-28 -left-28 w-[440px] h-[440px] bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -top-24 -right-24 w-[380px] h-[380px] bg-secondary/[0.05] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">GROUP</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.subsidiaries.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.subsidiaries.title}<span className="text-secondary italic">{c.subsidiaries.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.subsidiaries.subtitle}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.subsidiaries.cards.map((s, i) => (
              <a key={i} href={s.href} className="sub-card reveal flex flex-col rounded-3xl p-7 border border-gray-100 hover:border-secondary/50 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group/s" style={d(`${i * 0.08}s`)}>
                <span className="absolute top-2 right-5 font-heading text-5xl font-bold text-primary/5 select-none" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex items-start justify-between mb-5 relative z-10">
                  <span className="sub-mono w-14 h-14 rounded-2xl bg-primary text-secondary font-heading text-2xl font-bold flex items-center justify-center group-hover/s:bg-secondary group-hover/s:text-primary transition-colors">
                    {s.letter}
                  </span>
                  <span className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center group-hover/s:bg-secondary/20 transition-colors">
                    <i data-lucide="building-2" className="w-5 h-5 text-secondaryDark" />
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-primary relative z-10">{s.name}</h3>
                <p className="text-xs text-gray-400 mb-3 relative z-10">{s.legal}</p>
                <p className="text-[11px] uppercase tracking-widest text-secondaryDark font-bold mb-3">{s.industry}</p>
                <p className="text-sm text-gray-600 mb-4 relative z-10">{s.desc}</p>
                <span className="mt-auto pt-4 border-t border-gray-200/70 flex items-center justify-between relative z-10">
                  <span className="text-goldDeep font-semibold text-sm">Visit Company Page</span>
                  <span className="w-8 h-8 rounded-full border border-secondary/40 flex items-center justify-center group-hover/s:bg-secondary group-hover/s:border-secondary transition-all">
                    <i data-lucide="arrow-right" className="w-4 h-4 text-secondaryDark group-hover/s:text-primary group-hover/s:translate-x-0.5 transition-all" />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPACT / STATS ── */}
      <section className="py-20 md:py-28 bg-primary text-white grain scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-14 reveal">
            <span className="text-secondary text-sm uppercase tracking-widest font-semibold">{c.impact.label}</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mt-2">
              {c.impact.title}<span className="text-secondary">{c.impact.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto mt-4" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {c.impact.stats.map((s, i) => (
              <div key={i} className="reveal text-center" style={d(`${i * 0.08}s`)}>
                <div className="font-heading text-5xl md:text-6xl font-bold text-secondary mb-2 leading-none">
                  {s.value}{s.suffix && <span>{s.suffix}</span>}
                </div>
                <p className="text-xs uppercase tracking-widest text-white/60 mt-2">{s.label}</p>
              </div>
            ))}
          </div>

          {c.impact.body && (
            <p className="text-center max-w-3xl mx-auto text-white/70 text-base md:text-lg leading-relaxed reveal">{c.impact.body}</p>
          )}
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section id="contact" className="py-20 relative overflow-hidden text-center scroll-mt-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.cta.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 reveal">
          <span className="text-secondary text-xs uppercase tracking-[0.25em] font-bold">Partner With RAHAM Group</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mt-3 mb-5">
            {c.cta.title}<span className="text-secondary">{c.cta.titleHighlight}</span>
          </h2>
          <p className="text-white/75 max-w-xl mx-auto mb-8 text-sm md:text-base">{c.cta.body}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl">
              {c.cta.ctaLabel} <i data-lucide="arrow-right" className="w-4 h-4" />
            </Link>
            <a href="mailto:info@rahamgroupcoltd.com" className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white text-white font-semibold px-7 py-3.5 rounded-xl transition">
              <i data-lucide="mail" className="w-4 h-4" /> info@rahamgroupcoltd.com
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}