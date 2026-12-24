// app/subsidiaries/ayiikos-engineering/page.tsx
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { getAyiikosContent } from '@/lib/ayiikos';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Ayiikos Engineering · RAHAM Group',
  description:
    'Ayiikos Engineering Co. Ltd — engineering, construction and oil & gas support services across South Sudan and East Africa. Part of RAHAM Group.',
  alternates: { canonical: 'https://www.rahamgroupcoltd.com/subsidiaries/ayiikos-engineering' },
};

const d = (v: string) => ({ '--d': v } as CSSProperties);

export default async function AyiikosPage() {
  const c = await getAyiikosContent();
  const mailto = `mailto:${c.contact.email}`;

  return (
    <main>
      {/* ── HERO ── */}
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

            {/* ── BRAND LOGO ── */}
            <div className="mb-8 flex flex-wrap items-center gap-4 sm:gap-5 w-fit max-w-full">
              <div className="relative shrink-0 group">
                {/* soft gold glow behind card */}
                <span
                  className="absolute -inset-2 bg-secondary/35 rounded-2xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none"
                  aria-hidden="true"
                />

                {/* fixed-size white logo card */}
                <div className="relative w-48 sm:w-56 h-14 sm:h-16 rounded-xl bg-white p-1.5 shadow-2xl ring-2 ring-secondary/70 group-hover:ring-secondary transition-all duration-300 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/uploads/2026-12/lumoraayiikos.jpeg"
                    alt="Ayiikos Engineering Co. Ltd logo"
                    className="absolute inset-0 w-full h-full object-cover object-center scale-[1.22] -translate-x-[3%]"
                    loading="eager"
                    decoding="async"
                  />
                </div>

                {/* accent check badge */}
                <span
                  className="absolute -bottom-1.5 -right-1.5 z-10 w-5 h-5 rounded-full bg-secondary border-2 border-primary shadow-lg flex items-center justify-center"
                  aria-hidden="true"
                >
                  <i data-lucide="check" className="w-3 h-3 text-primary" />
                </span>
              </div>

              {/* sleek side label */}
              <div className="hidden sm:flex flex-col justify-center border-l border-white/20 pl-4 sm:pl-5">
                <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-secondary font-bold">
                  Part of RAHAM Group
                </span>
                <span className="text-xs md:text-sm text-white/75 tracking-wide mt-1">
                  Engineering · Construction · Oil &amp; Gas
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
              <a href="#projects" className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition backdrop-blur-sm">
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
        <span className="absolute top-8 right-0 font-heading font-bold text-[170px] leading-none text-primary/[0.035] select-none pointer-events-none hidden xl:block" aria-hidden="true">AYIIKOS</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="reveal relative pb-14 lg:pr-8">
              <div className="abt-dots absolute -top-7 -left-7 w-44 h-44 rounded-2xl" aria-hidden="true" />
              <div className="abt-frame relative">
                <div className="overflow-hidden rounded-[2rem] shadow-2xl group/abt relative z-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.about.image} alt="Ayiikos Engineering operations" className="w-full h-[420px] md:h-[560px] object-cover transition-transform duration-700 group-hover/abt:scale-105" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="abt-float absolute -right-2 md:-right-6 bottom-16 md:bottom-24 z-20 bg-primary text-white p-5 md:p-6 rounded-2xl shadow-xl border border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-4xl md:text-5xl font-bold text-secondary leading-none">A</span>
                    <span className="text-xs md:text-sm leading-tight text-white/85">Part of<br /><span className="text-secondary font-semibold">RAHAM Group</span></span>
                  </div>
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

      {/* ── SERVICES ── */}
      <section className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">SERVICES</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.services.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.services.title}<span className="text-secondary italic">{c.services.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.services.subtitle}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.services.items.map((s, i) => (
              <a key={i} href={mailto} className="svc-card reveal group/sv flex flex-col bg-white rounded-2xl p-7 border border-gray-100 hover:border-secondary/50 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300" style={d(`${i * 0.08}s`)}>
                <span className="absolute top-2 right-5 font-heading text-5xl font-bold text-primary/5 select-none" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-5 group-hover/sv:bg-secondary transition-colors">
                  <i data-lucide={s.icon} className="w-6 h-6 text-secondaryDark group-hover/sv:text-primary transition-colors" />
                </span>
                <h3 className="font-heading text-xl font-bold text-primary mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{s.desc}</p>
                <ul className="space-y-2 text-sm text-gray-500 mb-6">
                  {s.points.filter(Boolean).map((p, x) => (
                    <li key={x} className="flex gap-2.5 hover:text-primary hover:translate-x-0.5 transition-all">
                      <span className="text-secondary">✦</span> {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto pt-4 border-t border-gray-200/70 flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400 font-semibold">Enquire Now</span>
                  <span className="w-8 h-8 rounded-full border border-secondary/40 flex items-center justify-center group-hover/sv:bg-secondary group-hover/sv:border-secondary transition-all">
                    <i data-lucide="arrow-right" className="w-4 h-4 text-secondaryDark group-hover/sv:text-primary group-hover/sv:translate-x-0.5 transition-all" />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAPABILITIES ── */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.capabilities.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.capabilities.title}<span className="text-secondary italic">{c.capabilities.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.capabilities.subtitle}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.capabilities.items.map((cap, i) => (
              <div key={i} className="reveal group bg-light rounded-2xl p-7 border border-gray-100 hover:border-secondary/50 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col" style={d(`${i * 0.08}s`)}>
                <span className="w-12 h-12 rounded-xl bg-primary text-secondary flex items-center justify-center mb-5 group-hover:bg-secondary group-hover:text-primary transition-colors">
                  <i data-lucide={cap.icon} className="w-6 h-6" />
                </span>
                <h3 className="font-heading text-lg font-bold text-primary mb-2">{cap.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-5 flex-1">{cap.desc}</p>
                {cap.metric && (
                  <p className="pt-3 border-t border-gray-200 text-[11px] uppercase tracking-[0.18em] text-goldDeep font-bold flex items-center gap-1.5">
                    <i data-lucide="check" className="w-3.5 h-3.5" /> {cap.metric}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section className="py-20 md:py-28 bg-light relative overflow-hidden scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.industries.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.industries.title}<span className="text-secondary italic">{c.industries.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.industries.items.map((ind, i) => (
              <div key={i} className="reveal group bg-white rounded-2xl p-7 border border-gray-100 hover:border-secondary/50 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-center" style={d(`${i * 0.08}s`)}>
                <span className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-secondary transition-colors">
                  <i data-lucide={ind.icon} className="w-7 h-7 text-secondaryDark group-hover:text-primary transition-colors" />
                </span>
                <h3 className="font-heading text-lg font-bold text-primary mb-2">{ind.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ECO-AYiiKOS (highlighted band) ── */}
<section className="relative py-24 md:py-32 bg-primary text-white grain overflow-hidden scroll-mt-24">
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img src={c.eco.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
  <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-accent" />

  {/* Decorative blurs & watermark */}
  <div className="absolute -top-28 -right-28 w-[480px] h-[480px] bg-secondary/[0.08] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
  <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] bg-secondary/[0.05] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
  <span className="absolute top-8 right-0 font-heading font-bold text-[180px] leading-none text-white/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">ECO</span>

  <div className="relative z-10 max-w-7xl mx-auto px-6">

    {/* ── Part 1: Hero intro — split layout with featured image ── */}
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
      <div className="reveal">
        <span className="inline-flex items-center gap-3 text-secondary text-[11px] uppercase tracking-[0.3em] font-bold">
          <span className="w-8 h-px bg-secondary" />{c.eco.label}
        </span>
        <h2 className="font-heading text-4xl md:text-6xl font-bold mt-4 mb-3">{c.eco.name}</h2>
        <p className="font-heading text-xl md:text-2xl text-white/80 italic mb-6">{c.eco.tagline}</p>
        <div className="w-16 h-1 bg-secondary rounded mb-6" />
        <p className="text-white/85 text-base md:text-lg leading-relaxed">{c.eco.body}</p>

        <div className="mt-8 flex items-center gap-4">
          <span className="w-11 h-11 rounded-xl bg-secondary/15 border border-white/15 flex items-center justify-center">
            <i data-lucide="leaf" className="w-5 h-5 text-secondary" />
          </span>
          <p className="text-white/70 text-sm">
            Funded through a share of every <span className="text-secondary font-semibold">Ayiikos project</span> — impact built into the business model.
          </p>
        </div>
      </div>

      <div className="reveal relative pb-14 lg:pl-8" style={d('.15s')}>
        <div className="abt-dots absolute -top-7 -right-7 w-44 h-44 rounded-2xl" aria-hidden="true" />
        <div className="abt-frame relative">
          <div className="overflow-hidden rounded-[2rem] shadow-2xl group/eco relative z-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.eco.image}
              alt="ECO-AYiiKOS community initiatives"
              className="w-full h-[420px] md:h-[540px] object-cover transition-transform duration-700 group-hover/eco:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent pointer-events-none" />
          </div>
          <div className="abt-float absolute -left-2 md:-left-6 bottom-16 md:bottom-24 z-20 bg-secondary text-primary p-5 md:p-6 rounded-2xl shadow-xl border border-white/10">
            <p className="text-[10px] uppercase tracking-widest font-bold mb-1">Hybrid NGO</p>
            <p className="font-heading text-xl font-bold leading-tight">
              Community-led<br /><span className="text-primary/70">sustainability</span>
            </p>
          </div>
          <div className="hidden md:grid absolute -top-10 -right-8 z-30 w-24 h-24 place-items-center bg-white/90 backdrop-blur rounded-full shadow-lg border border-secondary/30">
            <span className="w-11 h-11 bg-secondary rounded-full flex items-center justify-center shadow-inner">
              <i data-lucide="heart-handshake" className="w-5 h-5 text-primary" />
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* ── Part 2: Goal · Mission · Vision — glass cards ── */}
    <div className="grid md:grid-cols-3 gap-6 mb-24">
      <div className="reveal glass rounded-3xl p-8 hover:border-secondary/40 hover:-translate-y-1 transition-all duration-300">
        <div className="w-12 h-12 rounded-xl bg-secondary/20 border border-white/15 flex items-center justify-center mb-4">
          <i data-lucide="target" className="w-6 h-6 text-secondary" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-secondary font-bold mb-3">Overall Goal</p>
        <h3 className="font-heading text-xl font-bold text-white mb-3">What we're working towards</h3>
        <p className="text-white/80 text-sm leading-relaxed">{c.eco.overallGoal}</p>
      </div>
      <div className="reveal glass rounded-3xl p-8 hover:border-secondary/40 hover:-translate-y-1 transition-all duration-300" style={d('.1s')}>
        <div className="w-12 h-12 rounded-xl bg-secondary/20 border border-white/15 flex items-center justify-center mb-4">
          <i data-lucide="compass" className="w-6 h-6 text-secondary" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-secondary font-bold mb-3">Mission</p>
        <h3 className="font-heading text-xl font-bold text-white mb-3">How we get there</h3>
        <p className="text-white/80 text-sm leading-relaxed">{c.eco.mission}</p>
      </div>
      <div className="reveal glass rounded-3xl p-8 hover:border-secondary/40 hover:-translate-y-1 transition-all duration-300" style={d('.2s')}>
        <div className="w-12 h-12 rounded-xl bg-secondary/20 border border-white/15 flex items-center justify-center mb-4">
          <i data-lucide="eye" className="w-6 h-6 text-secondary" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-secondary font-bold mb-3">Vision</p>
        <h3 className="font-heading text-xl font-bold text-white mb-3">The future we're building</h3>
        <p className="text-white/80 text-sm leading-relaxed">{c.eco.vision}</p>
      </div>
    </div>

    {/* ── Part 3: Core Objectives — split layout with secondary image ── */}
    <div className="grid lg:grid-cols-5 gap-10 items-center">
      <div className="lg:col-span-2 reveal" style={d('.1s')}>
        <span className="inline-flex items-center gap-2 text-secondary text-[11px] uppercase tracking-[0.25em] font-bold mb-3">
          <span className="w-6 h-px bg-secondary" /> Core Objectives
        </span>
        <h3 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
          Five principles that guide every <span className="text-secondary italic">ECO programme</span>
        </h3>
        <p className="text-white/70 text-sm leading-relaxed mb-6">
          Shaping how we work with communities, partners and local institutions across every intervention.
        </p>
        <div className="relative overflow-hidden rounded-2xl shadow-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={c.eco.imageSecondary || c.eco.image}
            alt="ECO community work in action"
            className="w-full h-64 object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-secondary/90 flex items-center justify-center">
              <i data-lucide="users" className="w-4 h-4 text-primary" />
            </span>
            <p className="text-white text-sm font-semibold">Community-led, locally owned</p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-3 space-y-3">
        {c.eco.objectives.filter(Boolean).map((o, i) => (
          <div
            key={i}
            className="reveal group flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 hover:bg-white/10 hover:border-secondary/40 hover:-translate-x-1 transition-all duration-300"
            style={d(`${0.15 + i * 0.08}s`)}
          >
            <span className="shrink-0 w-11 h-11 rounded-xl bg-secondary/20 border border-white/15 flex items-center justify-center font-heading font-bold text-secondary group-hover:bg-secondary group-hover:text-primary transition-colors">
              {String(i + 1).padStart(2, '0')}
            </span>
            <p className="text-white/90 text-sm leading-relaxed pt-2.5">{o}</p>
          </div>
        ))}
      </div>
    </div>

  </div>
</section>

      {/* ── SAFETY & COMPLIANCE ── */}
      <section className="py-20 md:py-28 bg-white scroll-mt-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2 reveal">
              <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
                <span className="w-8 h-px bg-secondary" />{c.safety.label}
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
                {c.safety.title}<span className="text-secondary italic">{c.safety.titleHighlight}</span>
              </h2>
              <div className="w-16 h-1 bg-secondary rounded mb-6" />
              <p className="text-gray-600 leading-relaxed mb-6">{c.safety.intro}</p>
              <blockquote className="border-l-4 border-secondary bg-warm/70 rounded-r-xl px-5 py-4 flex gap-3">
                <i data-lucide="shield-check" className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <p className="font-heading italic text-lg text-primary leading-snug">{c.safety.closing}</p>
              </blockquote>
            </div>
            <div className="lg:col-span-3">
              <div className="grid sm:grid-cols-2 gap-5">
                {c.safety.items.map((item, i) => (
                  <div key={i} className="led-card reveal group bg-light rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col" style={d(`${i * 0.08}s`)}>
                    <span className="absolute top-2 right-4 font-heading text-4xl font-bold text-primary/5 select-none" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="w-12 h-12 bg-primary/5 border border-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:border-secondary transition-colors">
                      <i data-lucide="shield-check" className="w-6 h-6 text-secondaryDark group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="font-bold text-primary mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.projects.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.projects.title}<span className="text-secondary italic">{c.projects.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.projects.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {c.projects.items.map((p, i) => (
              <article key={i} className="pj-card reveal group bg-white rounded-3xl border border-gray-100 hover:border-secondary/40 hover:shadow-2xl overflow-hidden flex flex-col" style={d(`${i * 0.1}s`)}>
                <div className="relative overflow-hidden h-64">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.title} className="pj-img w-full h-full object-cover" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent pointer-events-none" />
                  <div className="absolute bottom-5 left-5 right-5 z-10">
                    <h3 className="font-heading text-2xl font-bold text-white drop-shadow-lg leading-tight">{p.title}</h3>
                  </div>
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-goldDeep font-bold mb-3 flex items-center gap-2">
                    <i data-lucide="map-pin" className="w-3.5 h-3.5" /> {p.location}
                  </p>
                  <p className="text-xs text-gray-400 mb-4">{p.period}</p>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">{p.desc}</p>

                  <div className="grid grid-cols-3 gap-2.5 mb-6">
                    {p.stats.map((s, x) => (
                      <div key={x} className="pj-stat bg-light rounded-xl p-3 text-center border border-gray-100">
                        <span className="pj-stat-num block font-heading text-xl font-bold text-secondaryDark">
                          {s.value}{s.suffix ?? ''}
                        </span>
                        <span className="block text-[10px] uppercase tracking-wider text-gray-500 mt-0.5">{s.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-gray-200/80">
                    {p.tags.map((t, x) => (
                      <span key={x} className="text-[11px] bg-light border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full">{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section className="relative py-24 md:py-32 overflow-hidden text-center scroll-mt-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.cta.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/88" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 reveal">
          <span className="text-secondary text-xs uppercase tracking-[0.25em] font-bold">Ayiikos Engineering</span>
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