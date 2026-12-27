// app/page.tsx
import type { CSSProperties } from 'react';
import { getHomeContent } from '@/lib/content';
import RefreshOnBack from '@/components/home/RefreshOnBack';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const d = (v: string) => ({ '--d': v } as CSSProperties);
const dl = (i: number, s = 0.08) => d(`${(i * s).toFixed(2)}s`);
const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, '')}`;

export default async function HomePage() {
  
  const c = await getHomeContent();
  const subs = c.subsidiaries.items;
  const featured = c.projects.items.find((p) => p.featured) ?? c.projects.items[0];
  const rest = c.projects.items.filter((p) => p !== featured);
  const mail = c.contact.email;
  const head = c.contact.offices.find((o) => o.head) ?? c.contact.offices[0];
  const profile = c.about.profileDoc || `mailto:${mail}?subject=Company%20Profile%20Request`;
  const profileExt = c.about.profileDoc ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  const pill = 'text-[11px] bg-white border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full';

  return (
    <main>
      <RefreshOnBack />
      {/* HERO */}
      <section id="home" className="relative min-h-screen flex items-center scroll-mt-24">
        <div className="absolute inset-0" aria-hidden="true">
          {c.hero.slides.map((src, i) => (
            <img key={i} src={src} alt="" className={i === 0 ? 'hero-slide active' : 'hero-slide'} fetchPriority={i === 0 ? 'high' : undefined} decoding="async" />
          ))}
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6 py-20 md:py-28 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-white hero-stagger">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full mb-6 border border-white/20">
                <span className="w-2 h-2 bg-secondary rounded-full" />
                <span className="text-sm font-medium tracking-wide">{c.hero.badge}</span>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] mb-5">
                {c.hero.titleA}<span className="text-secondary">{c.hero.titleHighlight}</span><br />{c.hero.titleB}
              </h1>
              <p className="text-base md:text-lg text-white/90 max-w-xl mb-8 leading-relaxed">{c.hero.subtitle}</p>
              <div className="flex flex-wrap gap-4">
                <a href="/contact" className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl">{c.hero.primaryCta} <i data-lucide="arrow-right" className="w-5 h-5" /></a>
                <a href="#subsidiaries" className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition backdrop-blur-sm"><i data-lucide="building-2" className="w-5 h-5" /> {c.hero.secondaryCta}</a>
              </div>
              <div className="flex flex-wrap gap-6 sm:gap-10 mt-12 pt-6 border-t border-white/20">
                {c.hero.stats.map((s, i) => (
                  <div key={i}>
                    <div className="text-3xl font-bold text-secondary counter" data-target={s.value} data-suffix={s.suffix || undefined}>0</div>
                    <div className="text-xs text-white/70 uppercase tracking-wider mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/[.97] rounded-3xl shadow-2xl p-6 sm:p-8 max-w-md mx-auto lg:ml-auto w-full border border-white/30 reveal" style={d('.3s')}>
              <h2 className="font-heading text-2xl font-bold text-primary mb-1">{c.hero.glanceTitle}</h2>
              <p className="text-gray-500 text-sm mb-5">{c.hero.glanceSubtitle}</p>
              <div className="space-y-2.5">
                {subs.map((s, i) => (
                  <a key={i} href={s.href} className="w-full flex items-center gap-3 p-3 rounded-xl bg-light hover:bg-warm border border-transparent hover:border-secondary/40 transition text-left group/sub">
                    <span className="w-10 h-10 rounded-lg bg-primary text-secondary font-heading font-bold flex items-center justify-center shrink-0">{s.letter}</span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-primary">{s.name}</span>
                      <span className="block text-xs text-gray-500">{s.tagline}</span>
                    </span>
                    <i data-lucide="chevron-right" className="w-4 h-4 text-gray-300 group-hover/sub:text-secondary group-hover/sub:translate-x-1 transition-all" />
                  </a>
                ))}
              </div>
              <p className="flex items-center gap-2 text-xs text-gray-400 mt-5 pt-4 border-t border-gray-100"><i data-lucide="map-pin" className="w-3.5 h-3.5 text-secondary" /> {c.hero.glanceFootnote}</p>
            </div>
          </div>
        </div>
        <div id="hero-dots" className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5" role="tablist" aria-label="Hero slides" />
        <a href="#about" className="absolute bottom-6 right-6 animate-bounce text-white/70 hover:text-white z-20 hidden md:block" aria-label="Scroll down"><i data-lucide="arrow-down" className="w-6 h-6" /></a>
      </section>

      {/* MARQUEE */}
      <section className="bg-warm py-7 border-y border-gray-200/50">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-8 md:gap-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 whitespace-nowrap">{c.sectors.eyebrow}</span>
          <div className="marquee relative flex-1 overflow-hidden">
            <div className="scrolling-track">
              {[0, 1].map((g) => (
                <div key={g} className="marquee-group text-sm font-bold text-gray-600" aria-hidden={g === 1 || undefined}>
                  {[...c.sectors.items, ...c.sectors.items].map((s, i) => (
                    <span key={i} className="contents"><span>{s.title}</span><span className="text-secondary">✦</span></span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 md:py-28 bg-white scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-28 -right-28 w-[480px] h-[480px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-8 right-0 font-heading font-bold text-[170px] leading-none text-primary/[0.035] select-none pointer-events-none hidden xl:block" aria-hidden="true">RAHAM</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="reveal relative pb-14 lg:pr-8">
              <div className="abt-dots absolute -top-7 -left-7 w-44 h-44 rounded-2xl" aria-hidden="true" />
              <div className="abt-frame relative">
                <div className="overflow-hidden rounded-[2rem] shadow-2xl group/abt relative z-10">
                  <img src={c.about.image} alt="RAHAM Group team collaborating" className="w-full h-[420px] md:h-[560px] object-cover transition-transform duration-700 group-hover/abt:scale-105" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent pointer-events-none" />
                </div>
                <img src={c.about.imageSmall} alt="Strategy and planning at RAHAM Group" className="hidden sm:block absolute -bottom-10 -left-3 md:-left-8 w-44 md:w-60 h-28 md:h-40 object-cover rounded-2xl border-4 border-white shadow-2xl z-20" loading="lazy" decoding="async" />
                <div className="abt-float absolute -right-2 md:-right-6 bottom-16 md:bottom-24 z-20 bg-primary text-white p-5 md:p-6 rounded-2xl shadow-xl border border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-4xl md:text-5xl font-bold text-secondary leading-none">{subs.length}</span>
                    <span className="text-xs md:text-sm leading-tight text-white/85">Companies<br /><span className="text-secondary font-semibold">One Vision</span></span>
                  </div>
                  <div className="w-full h-px bg-white/15 my-3" />
                  <p className="text-[11px] text-white/60 flex items-center gap-1.5"><i data-lucide="map-pin" className="w-3 h-3 text-secondary" /> {c.hero.glanceFootnote.replace('Headquartered in ', '')}</p>
                </div>
                <div className="hidden md:grid absolute -top-10 -right-8 z-30 w-28 h-28 place-items-center bg-white/90 backdrop-blur rounded-full shadow-lg border border-secondary/30">
                  <svg viewBox="0 0 100 100" className="abt-spin absolute inset-0 w-full h-full" aria-hidden="true">
                    <defs><path id="abtCirclePath" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" /></defs>
                    <text fill="#8F7335" fontSize="7.5" letterSpacing="2" fontWeight="600" style={{ fontFamily: "'Inter',sans-serif" }}>
                      <textPath href="#abtCirclePath">BUILDING TOMORROW, TOGETHER — RAHAM — </textPath>
                    </text>
                  </svg>
                  <span className="w-11 h-11 bg-secondary rounded-full flex items-center justify-center shadow-inner"><i data-lucide="landmark" className="w-5 h-5 text-primary" /></span>
                </div>
              </div>
            </div>
            <div className="reveal" style={d('.15s')}>
              <span className="inline-flex items-center gap-3 text-goldDeep font-semibold text-sm uppercase tracking-widest"><span className="w-8 h-px bg-secondary" /> {c.about.eyebrow}</span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-5 leading-tight">{c.about.title}<em className="text-secondary not-italic font-heading italic">{c.about.highlight}</em></h2>
              <div className="w-16 h-1 bg-secondary rounded mb-6" />
              <p className="abt-lead text-gray-600 leading-relaxed mb-4 text-base md:text-lg">{c.about.lead}</p>
              <p className="text-gray-600 leading-relaxed mb-6">{c.about.body}</p>
              <blockquote className="border-l-4 border-secondary bg-warm/70 rounded-r-xl px-5 py-4 mb-7 flex gap-3">
                <i data-lucide="quote" className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <p className="font-heading italic text-lg text-primary leading-snug">{c.about.quote}</p>
              </blockquote>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                {c.about.features.map((f, i) => (
                  <div key={i} className="flex items-start gap-3 bg-light/80 border border-gray-100 rounded-xl p-4 hover:border-secondary/40 hover:shadow-md transition-all">
                    <span className="w-9 h-9 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0"><i data-lucide={f.icon} className="w-5 h-5 text-secondaryDark" /></span>
                    <span><span className="block text-sm font-semibold text-primary">{f.title}</span><span className="block text-xs text-gray-500 mt-0.5">{f.desc}</span></span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a href="#subsidiaries" className="btn-shine inline-flex items-center gap-2 bg-primary hover:bg-accent text-white font-semibold px-7 py-3.5 rounded-xl transition shadow-md">Meet Our Companies <i data-lucide="arrow-right" className="w-5 h-5" /></a>
                <a href={profile} {...profileExt} className="inline-flex items-center gap-2 border border-primary/15 hover:border-secondary text-primary font-semibold px-7 py-3.5 rounded-xl transition hover:bg-warm"><i data-lucide="file-text" className="w-4 h-4 text-secondaryDark" /> Request Profile</a>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-5 mt-24 mb-9 reveal" aria-hidden="true">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-secondary/40" />
            <span className="text-goldDeep text-xs font-bold uppercase tracking-[0.25em] whitespace-nowrap">✦ &nbsp;Our Core Values&nbsp; ✦</span>
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-secondary/40" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {c.about.values.map((v, i) => (
              <div key={i} className="abt-value reveal group bg-light rounded-2xl p-6 text-center border border-gray-100 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300" style={dl(i)}>
                <span className="absolute top-2 right-4 font-heading text-4xl font-bold text-primary/5 select-none" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary group-hover:text-primary transition-colors"><i data-lucide={v.icon} className="w-6 h-6" /></span>
                <h3 className="font-heading text-lg font-bold text-primary mb-1.5">{v.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="abt-vm reveal bg-light rounded-3xl p-8 md:p-9 border border-gray-100 relative overflow-hidden group">
              <i data-lucide="eye" className="absolute -bottom-7 -right-7 w-40 h-40 text-primary/[0.05] rotate-12 pointer-events-none" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 text-goldDeep text-[11px] font-bold uppercase tracking-[0.2em] mb-4"><span className="w-6 h-px bg-secondary" /> Where We&apos;re Going</span>
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary transition-colors"><i data-lucide="eye" className="w-6 h-6 text-secondaryDark group-hover:text-primary transition-colors" /></div>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-3">{c.about.vision.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-5">{c.about.vision.body}</p>
              <div className="flex flex-wrap gap-2">{c.about.vision.tags.map((t, i) => <span key={i} className="text-[11px] font-semibold text-goldDeep bg-secondary/10 border border-secondary/25 px-3 py-1 rounded-full">{t}</span>)}</div>
            </div>
            <div className="abt-vm reveal bg-primary rounded-3xl p-8 md:p-9 relative overflow-hidden grain group" style={d('.15s')}>
              <i data-lucide="compass" className="absolute -bottom-7 -right-7 w-40 h-40 text-white/[0.06] rotate-12 pointer-events-none" aria-hidden="true" />
              <span className="relative z-10 inline-flex items-center gap-2 text-secondary text-[11px] font-bold uppercase tracking-[0.2em] mb-4"><span className="w-6 h-px bg-secondary" /> How We Get There</span>
              <div className="relative z-10 w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mb-4 group-hover:bg-secondary transition-colors"><i data-lucide="compass" className="w-6 h-6 text-secondary group-hover:text-primary transition-colors" /></div>
              <h3 className="relative z-10 font-heading text-2xl md:text-3xl font-bold text-white mb-3">{c.about.mission.title}</h3>
              <p className="relative z-10 text-white/75 leading-relaxed mb-5">{c.about.mission.body}</p>
              <div className="relative z-10 flex flex-wrap gap-2">{c.about.mission.tags.map((t, i) => <span key={i} className="text-[11px] font-semibold text-secondary bg-white/5 border border-white/20 px-3 py-1 rounded-full">{t}</span>)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section id="sectors" className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-28 -right-28 w-[460px] h-[460px] bg-secondary/[0.07] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">SECTORS</span>
        <div className="sec-dots absolute left-6 top-12 w-36 h-36 rounded-2xl hidden lg:block pointer-events-none" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold"><span className="w-8 h-px bg-secondary/60" />{c.sectors.eyebrow}<span className="w-8 h-px bg-secondary/60" /></span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">{c.sectors.title}<span className="text-secondary italic">{c.sectors.highlight}</span></h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.sectors.subtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {c.sectors.items.map((s, i) => (
              <div key={i} className="card-lift sec-card group reveal flex flex-col" style={dl(i % 3, 0.1)}>
                <div className="sec-imgwrap">
                  <img src={s.image} alt={s.title} className="sec-img" loading="lazy" decoding="async" />
                  <span className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold text-primary flex items-center gap-1.5 shadow-sm"><i data-lucide={s.icon} className="w-3.5 h-3.5 text-secondaryDark" /> {String(i + 1).padStart(2, '0')}</span>
                  <span className="sec-underline" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-heading text-xl font-bold text-primary mb-2">{s.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{s.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">{s.tags.map((t, x) => <span key={x} className="text-[11px] bg-light border border-gray-200 text-gray-500 px-2.5 py-1 rounded-full group-hover:border-secondary/30 transition-colors">{t}</span>)}</div>
                  <a href={s.href} className="mt-auto pt-4 border-t border-gray-100 block">
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-gray-400 mb-0.5">Led by</span>
                    <span className="inline-flex items-center gap-1.5 text-goldDeep font-semibold text-sm group-hover:gap-3 transition-all">{s.company} <i data-lucide="arrow-right" className="w-4 h-4" /></span>
                  </a>
                </div>
              </div>
            ))}
            <div className="reveal bg-primary rounded-3xl p-8 flex flex-col justify-center text-white grain relative overflow-hidden" style={d('.3s')}>
              <i data-lucide="landmark" className="absolute -bottom-8 -right-8 w-44 h-44 text-white/[0.05] rotate-12 pointer-events-none" aria-hidden="true" />
              <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/15 rounded-bl-full" aria-hidden="true" />
              <h3 className="font-heading text-2xl md:text-3xl font-bold mb-3 relative z-10">{c.sectors.darkTitle}<br /><span className="text-secondary italic">{c.sectors.darkHighlight}</span></h3>
              <p className="text-white/70 text-sm mb-6 relative z-10">{c.sectors.darkDesc}</p>
              <div className="flex items-center gap-2 mb-6 relative z-10">
                {subs.map((s, i) => <a key={i} href={s.href} title={s.name} className="w-9 h-9 rounded-full bg-white/10 border border-white/15 text-secondary font-heading font-bold flex items-center justify-center hover:bg-secondary hover:text-primary hover:-translate-y-1 transition-all">{s.letter}</a>)}
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-5 relative z-10">{subs.length} Companies · {c.contact.offices.length} Countries · 1 Standard</p>
              <a href="#subsidiaries" className="relative z-10 inline-flex items-center gap-2 text-secondary font-semibold text-sm hover:gap-3 transition-all w-fit">Explore Subsidiaries <i data-lucide="arrow-right" className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* SUBSIDIARIES */}
      <section id="subsidiaries" className="py-20 md:py-28 bg-white scroll-mt-24 relative overflow-hidden">
        <div className="absolute -bottom-28 -left-28 w-[440px] h-[440px] bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -top-24 -right-24 w-[380px] h-[380px] bg-secondary/[0.05] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">GROUP</span>
        <div className="sub-dots absolute right-8 bottom-16 w-36 h-36 rounded-2xl hidden lg:block pointer-events-none" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold"><span className="w-8 h-px bg-secondary/60" />{c.subsidiaries.eyebrow}<span className="w-8 h-px bg-secondary/60" /></span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">{c.subsidiaries.title}<span className="text-secondary italic">{c.subsidiaries.highlight}</span></h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.subsidiaries.subtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {subs.map((s, i) => (
              <a key={i} href={s.href} className="sub-card reveal flex flex-col rounded-3xl p-7 border border-gray-100 hover:border-secondary/50 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group/s" style={dl(i)}>
                <span className="absolute top-2 right-5 font-heading text-5xl font-bold text-primary/5 select-none" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="flex items-start justify-between mb-5 relative z-10">
                  <span className="sub-mono w-14 h-14 rounded-2xl bg-primary text-secondary font-heading text-2xl font-bold flex items-center justify-center group-hover/s:bg-secondary group-hover/s:text-primary transition-colors">{s.letter}</span>
                  <span className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center group-hover/s:bg-secondary/20 transition-colors"><i data-lucide={s.icon} className="w-5 h-5 text-secondaryDark" /></span>
                </div>
                <h3 className="font-heading text-xl font-bold text-primary relative z-10">{s.name}</h3>
                <p className="text-xs text-gray-400 mb-3 relative z-10">{s.legal}</p>
                <p className="text-sm text-gray-600 mb-4 relative z-10">{s.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-6 relative z-10">{s.tags.map((t, x) => <span key={x} className="text-[11px] bg-white border border-gray-200 text-gray-500 px-2.5 py-1 rounded-full group-hover/s:border-secondary/30 transition-colors">{t}</span>)}</div>
                <span className="mt-auto pt-4 border-t border-gray-200/70 flex items-center justify-between relative z-10">
                  <span className="text-goldDeep font-semibold text-sm">Visit Company Page</span>
                  <span className="w-8 h-8 rounded-full border border-secondary/40 flex items-center justify-center group-hover/s:bg-secondary group-hover/s:border-secondary transition-all"><i data-lucide="arrow-right" className="w-4 h-4 text-secondaryDark group-hover/s:text-primary group-hover/s:translate-x-0.5 transition-all" /></span>
                </span>
              </a>
            ))}
            <div className="reveal bg-secondary/10 rounded-3xl p-7 border-2 border-dashed border-secondary/40 flex flex-col items-center justify-center text-center relative overflow-hidden hover:border-secondary/70 transition-colors" style={d('.4s')}>
              <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/15 rounded-bl-full" aria-hidden="true" />
              <span className="w-14 h-14 rounded-2xl bg-secondary text-primary flex items-center justify-center mb-4 shadow-md"><i data-lucide="file-text" className="w-7 h-7" /></span>
              <h3 className="font-heading text-xl font-bold text-primary mb-2">Want the Full Picture?</h3>
              <p className="text-sm text-gray-600 mb-4">Request our corporate profile for governance, capabilities and track record across all {subs.length} companies.</p>
              <div className="flex flex-wrap justify-center gap-1.5 mb-5">{['Governance', 'Capabilities', 'Track Record'].map((t) => <span key={t} className="text-[11px] bg-white/80 border border-secondary/25 text-goldDeep font-medium px-2.5 py-1 rounded-full">{t}</span>)}</div>
              <a href={profile} {...profileExt} className="btn-shine inline-flex items-center gap-2 bg-primary hover:bg-accent text-white text-sm font-semibold px-6 py-3 rounded-xl transition shadow-md">Request Company Profile <i data-lucide="arrow-right" className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
      </section>

    <section id="leadership" className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <i data-lucide="landmark" className="absolute -right-14 -top-8 w-[260px] h-[260px] text-primary/[0.03] pointer-events-none hidden xl:block" aria-hidden="true" />
        <div className="led-dots absolute left-8 bottom-14 w-36 h-36 rounded-2xl hidden lg:block pointer-events-none" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2 reveal">
              <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold"><span className="w-8 h-px bg-secondary" />{c.leadership.eyebrow}</span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">{c.leadership.title}<span className="text-secondary italic">{c.leadership.highlight}</span></h2>
              <div className="w-16 h-1 bg-secondary rounded mb-6" />
              <p className="text-gray-600 leading-relaxed mb-4 text-base md:text-lg">
                {(c.leadership.lead || '').replace(/independent oversight/gi, 'management accountability')}
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                {(c.leadership.body || '').replace(/independent oversight/gi, 'management accountability')}
              </p>
              <blockquote className="border-l-4 border-secondary bg-white/80 rounded-r-xl px-5 py-4 mb-7 flex gap-3 shadow-sm">
                <i data-lucide="quote" className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <p className="font-heading italic text-xl text-primary leading-snug">
                  {(c.leadership.quote || '').replace(/independent oversight/gi, 'management accountability')}
                </p>
              </blockquote>
              <div className="grid sm:grid-cols-2 gap-2.5 mb-8">
                {c.leadership.checks.filter(Boolean).map((k, i) => (
                  <div key={i} className="flex items-center gap-2.5 bg-white rounded-lg px-3 py-2.5 border border-gray-100 shadow-sm hover:border-secondary/40 transition-colors">
                    <span className="w-6 h-6 rounded-md bg-secondary/10 flex items-center justify-center shrink-0"><i data-lucide="check" className="w-3.5 h-3.5 text-secondaryDark" /></span>
                    <span className="text-xs text-gray-600">
                      {(k || '').replace(/independent oversight/gi, 'management accountability')}
                    </span>
                  </div>
                ))}
              </div>
              <a href={`mailto:${mail}?subject=Leadership%20%26%20Company%20Profile%20Request`} className="inline-flex items-center gap-3 text-goldDeep font-semibold text-sm group/l">
                Request detailed leadership profiles
                <span className="w-8 h-8 rounded-full border border-secondary/40 flex items-center justify-center group-hover/l:bg-secondary group-hover/l:border-secondary transition-all"><i data-lucide="arrow-right" className="w-4 h-4 text-secondaryDark group-hover/l:text-primary group-hover/l:translate-x-0.5 transition-all" /></span>
              </a>
            </div>
            <div className="lg:col-span-3">
              <div className="grid sm:grid-cols-2 gap-5">
                {c.leadership.cards.map((k, i) => (
                  <div key={i} className="led-card reveal group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col" style={dl(i, 0.1)}>
                    <span className="absolute top-2 right-4 font-heading text-4xl font-bold text-primary/5 select-none" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <div className="w-12 h-12 bg-primary/5 border border-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:border-secondary transition-colors"><i data-lucide={k.icon} className="w-6 h-6 text-secondaryDark group-hover:text-primary transition-colors" /></div>
                    <h3 className="font-bold text-primary mb-2">
                      {(k.title || '').replace(/independent oversight/gi, 'management accountability')}
                    </h3>
                    <p className="text-sm text-gray-500 mb-4">
                      {(k.desc || '').replace(/independent oversight/gi, 'management accountability')}
                    </p>
                    <p className="mt-auto pt-3 border-t border-gray-100 text-[10px] uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary" /> {(k.tag || '').replace(/independent oversight/gi, 'management accountability')}
                    </p>
                  </div>
                ))}

                {/* ── Managing Director spotlight card: Babangida Haider Juma ── */}
                {(() => {
                  const md = ((c.leadership as unknown as Record<string, any>)?.managingDirector || {}) as Record<string, any>;
                  const mdName = md.name || 'Babangida Haider Juma';
                  const mdRole = md.role || 'Managing Director, Ayiikos Engineering';
                  const mdCompany = md.company || 'Ayiikos Engineering';
                  const mdPhoto =
                    md.photo ||
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80';
                  const mdBio1 =
                    md.bio1 ||
                    'Babangida Haider Juma leads Ayiikos Engineering Co. Ltd, directing civil, commercial and infrastructure delivery across South Sudan. He brings hands-on engineering management experience spanning design-and-build projects, heavy civil works and oil & gas support operations.';
                  const mdBio2 =
                    md.bio2 ||
                    'His leadership focus is disciplined project execution — transparent scoping, strict HSE and quality compliance, local workforce development and verified handover documentation on every site.';
                  const mdHighlights: string[] =
                    Array.isArray(md.highlights) && md.highlights.filter(Boolean).length
                      ? md.highlights.filter(Boolean)
                      : [
                          'Design & Build Delivery',
                          'HSE & Quality Compliance',
                          'Heavy Civil & Infrastructure',
                          'Local Workforce Development',
                        ];

                  return (
                    <div
                      className="led-card reveal group relative sm:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                      style={dl(4, 0.1)}
                    >
                      <span
                        className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-secondaryDark via-secondary to-secondaryDark opacity-80 group-hover:opacity-100 transition-opacity"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute top-2 right-5 font-heading text-5xl font-bold text-primary/[0.05] select-none pointer-events-none"
                        aria-hidden="true"
                      >
                        05
                      </span>

                      <div className="p-6 md:p-7 flex flex-col md:flex-row gap-6 md:gap-7 items-start">
                        <div className="relative shrink-0 mx-auto md:mx-0">
                          <div className="relative w-32 h-36 md:w-36 md:h-44 rounded-2xl overflow-hidden ring-4 ring-secondary/30 shadow-xl bg-primary/5">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={mdPhoto}
                              alt={`${mdName} — ${mdRole}`}
                              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                              loading="lazy"
                              decoding="async"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent pointer-events-none" />
                          </div>
                          <span className="absolute -bottom-2 -right-2 rounded-full bg-secondary text-primary text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-1 shadow-md border-2 border-white">
                            MD
                          </span>
                        </div>

                        <div className="min-w-0 flex-1 w-full">
                          <div className="flex flex-wrap items-center gap-2 mb-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 border border-secondary/30 px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-bold text-goldDeep">
                              <i data-lucide="briefcase" className="w-3 h-3" /> Subsidiary Leadership
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/5 border border-primary/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold text-gray-500">
                              <i data-lucide="building-2" className="w-3 h-3 text-secondaryDark" /> {mdCompany}
                            </span>
                          </div>

                          <h3 className="font-heading text-2xl font-bold text-primary leading-tight mb-1">{mdName}</h3>
                          <p className="text-sm font-semibold text-secondaryDark mb-4">{mdRole}</p>

                          <p className="text-sm text-gray-600 leading-relaxed mb-3">{mdBio1}</p>
                          <p className="text-sm text-gray-600 leading-relaxed mb-5">{mdBio2}</p>

                          <div className="grid sm:grid-cols-2 gap-2 mb-5">
                            {mdHighlights.map((h, x) => (
                              <div key={x} className="flex items-center gap-2 rounded-lg bg-light/80 border border-gray-100 px-3 py-2">
                                <span className="w-5 h-5 rounded-md bg-secondary/15 flex items-center justify-center shrink-0">
                                  <i data-lucide="check" className="w-3 h-3 text-secondaryDark" />
                                </span>
                                <span className="text-[11px] font-semibold text-gray-600">{h}</span>
                              </div>
                            ))}
                          </div>

                          <p className="pt-3 border-t border-gray-100 text-[10px] uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary" /> {mdCompany} · Managing Director
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

              <div className="reveal bg-primary grain rounded-2xl px-5 py-4 mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[11px] uppercase tracking-[0.18em]" style={d('.4s')}>
                <span className="relative z-10 text-secondary font-bold">Board</span>
                <i data-lucide="chevron-right" className="relative z-10 w-3.5 h-3.5 text-white/30" />
                <span className="relative z-10 text-white/80 font-semibold">Executive</span>
                <i data-lucide="chevron-right" className="relative z-10 w-3.5 h-3.5 text-white/30" />
                <span className="relative z-10 text-white/80 font-semibold">Subsidiaries</span>
                <i data-lucide="chevron-right" className="relative z-10 w-3.5 h-3.5 text-white/30" />
                <span className="relative z-10 text-white/80 font-semibold">Compliance</span>
                <span className="relative z-10 hidden sm:inline-flex items-center gap-1.5 text-white/40 normal-case tracking-normal ml-2 pl-3 border-l border-white/15"><i data-lucide="shield-check" className="w-3.5 h-3.5 text-secondary" /> One chain of accountability</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 md:py-28 bg-white scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-28 -left-28 w-[400px] h-[400px] bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">SERVICES</span>
        <div className="svc-dots absolute left-6 top-12 w-36 h-36 rounded-2xl hidden lg:block pointer-events-none" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold"><span className="w-8 h-px bg-secondary/60" />{c.services.eyebrow}<span className="w-8 h-px bg-secondary/60" /></span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">{c.services.title}<span className="text-secondary italic">{c.services.highlight}</span></h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.services.subtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.services.items.map((s, i) => (
              <a key={i} href="/contact" className="svc-card reveal group/sv flex flex-col bg-light rounded-2xl p-7 border border-gray-100 hover:border-secondary/50 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300" style={dl(i % 3)}>
                <span className="absolute top-2 right-5 font-heading text-5xl font-bold text-primary/5 select-none" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-5 group-hover/sv:bg-secondary transition-colors"><i data-lucide={s.icon} className="w-6 h-6 text-secondaryDark group-hover/sv:text-primary transition-colors" /></span>
                <h3 className="font-heading text-xl font-bold text-primary mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{s.desc}</p>
                <ul className="space-y-2 text-sm text-gray-500 mb-6">{s.points.filter(Boolean).map((p, x) => <li key={x} className="flex gap-2.5 hover:text-primary hover:translate-x-0.5 transition-all"><span className="text-secondary">✦</span> {p}</li>)}</ul>
                <span className="mt-auto pt-4 border-t border-gray-200/70 flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400 font-semibold">Enquire Now</span>
                  <span className="w-8 h-8 rounded-full border border-secondary/40 flex items-center justify-center group-hover/sv:bg-secondary group-hover/sv:border-secondary transition-all"><i data-lucide="arrow-right" className="w-4 h-4 text-secondaryDark group-hover/sv:text-primary group-hover/sv:translate-x-0.5 transition-all" /></span>
                </span>
              </a>
            ))}
          </div>
          <div className="reveal bg-primary grain rounded-3xl p-8 md:p-10 mt-12 relative overflow-hidden flex flex-col md:flex-row md:items-center gap-8 md:justify-between" style={d('.15s')}>
            <i data-lucide="landmark" className="absolute -bottom-8 -right-8 w-44 h-44 text-white/[0.05] rotate-12 pointer-events-none" aria-hidden="true" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/15 rounded-bl-full" aria-hidden="true" />
            <div className="relative z-10 max-w-xl">
              <span className="inline-flex items-center gap-2 text-secondary text-[11px] font-bold uppercase tracking-[0.2em] mb-3"><span className="w-6 h-px bg-secondary" /> Full Portfolio</span>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-2">The Full Group <span className="text-secondary italic">Capability Set</span></h3>
              <p className="text-white/70 text-sm">Explore the complete service portfolio across our {subs.length} companies, or tell us what you need and we will assemble the right team.</p>
            </div>
            <div className="relative z-10 shrink-0">
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="/services" className="btn-shine pulse-btn inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-lg">View All Services <i data-lucide="arrow-right" className="w-5 h-5" /></a>
                <a href="/contact" className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition"><i data-lucide="send" className="w-4 h-4" /> Talk to Our Team</a>
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mt-4 text-center sm:text-right">{c.services.items.length} Service Lines · {subs.length} Companies · {c.contact.offices.length} Countries</p>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">PROCESS</span>
        <div className="apr-dots absolute right-8 bottom-14 w-36 h-36 rounded-2xl hidden lg:block pointer-events-none" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold"><span className="w-8 h-px bg-secondary/60" />{c.approach.eyebrow}<span className="w-8 h-px bg-secondary/60" /></span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">{c.approach.title}<span className="text-secondary italic">{c.approach.highlight}</span></h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.approach.subtitle}</p>
          </div>
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="apr-line hidden lg:block absolute top-7 left-[12%] right-[12%]" aria-hidden="true" />
            {c.approach.steps.map((s, i) => (
              <div key={i} className="apr-card reveal group/ap bg-white p-7 rounded-2xl shadow-sm border border-gray-100 relative hover:border-secondary/40 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col" style={dl(i, 0.1)}>
                <div className="apr-circle w-14 h-14 bg-primary text-secondary rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-light relative z-10">
                  <span className="apr-num font-heading text-xl font-bold">{i + 1}</span>
                  <span className="apr-ico"><i data-lucide={s.icon} className="w-5 h-5" /></span>
                </div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-goldDeep font-bold mb-1.5">Step {String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-heading text-lg font-bold text-primary mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 mb-5">{s.desc}</p>
                <p className="mt-auto pt-3 border-t border-gray-100 text-[11px] text-gray-400 flex items-center justify-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-secondary" /> {s.note}</p>
              </div>
            ))}
          </div>
          <div className="reveal flex justify-center mt-12" style={d('.4s')}>
            <div className="inline-flex flex-wrap items-center justify-center gap-4 bg-white border border-secondary/30 rounded-full pl-7 pr-2 py-2 shadow-sm">
              <span className="text-sm text-gray-600 font-medium">Ready to start step one?</span>
              <a href="/contact" className="btn-shine inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary text-sm font-bold px-6 py-2.5 rounded-full transition">Start the Conversation <i data-lucide="arrow-right" className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* OUR CAPABILITIES */}
      <section id="capabilities" className="py-20 md:py-28 bg-white scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-28 -right-28 w-[460px] h-[460px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-28 -left-28 w-[420px] h-[420px] bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">CAPABILITIES</span>
        <div className="pj-dots absolute left-6 top-12 w-36 h-36 rounded-2xl hidden lg:block pointer-events-none" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 reveal">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
                <span className="w-8 h-px bg-secondary/60" />
                Our Capabilities
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
                What <span className="text-secondary italic">Ayiikos Engineering Delivers</span>
              </h2>
              <div className="w-16 h-1 bg-secondary rounded mb-5" />
              <p className="text-gray-600 leading-relaxed">
                Ayiikos Engineering Co. Ltd is the operating company of RAHAM Group. We support oil and gas operators, humanitarian organisations and development clients with practical civil works delivered safely and on schedule.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 — Road and Earthworks */}
            <article className="pj-card reveal group bg-light rounded-3xl border border-gray-100 hover:border-secondary/40 hover:shadow-2xl p-7 flex flex-col" style={d('.1s')}>
              <span className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
                <i data-lucide="hard-hat" className="w-6 h-6 text-secondary group-hover:text-primary transition-colors" />
              </span>
              <h3 className="font-heading text-xl font-bold text-primary leading-tight mb-3">Road and Earthworks</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Site clearing, grading, road construction and rehabilitation, borrow pit works and drainage.
              </p>
            </article>

            {/* Card 2 — Civil and Structural Works */}
            <article className="pj-card reveal group bg-light rounded-3xl border border-gray-100 hover:border-secondary/40 hover:shadow-2xl p-7 flex flex-col" style={d('.2s')}>
              <span className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
                <i data-lucide="building-2" className="w-6 h-6 text-secondary group-hover:text-primary transition-colors" />
              </span>
              <h3 className="font-heading text-xl font-bold text-primary leading-tight mb-3">Civil and Structural Works</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Reinforced concrete foundations, buildings, retrofit and rehabilitation works, with design and BOQ preparation.
              </p>
            </article>

            {/* Card 3 — Fencing and Site Security Works */}
            <article className="pj-card reveal group bg-light rounded-3xl border border-gray-100 hover:border-secondary/40 hover:shadow-2xl p-7 flex flex-col" style={d('.3s')}>
              <span className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
                <i data-lucide="shield-check" className="w-6 h-6 text-secondary group-hover:text-primary transition-colors" />
              </span>
              <h3 className="font-heading text-xl font-bold text-primary leading-tight mb-3">Fencing and Site Security Works</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Perimeter safety fencing, razor-wire and chain-link fencing, and site protection works for operational facilities.
              </p>
            </article>

            {/* Card 4 — Plant Hire and Site Support */}
            <article className="pj-card reveal group bg-light rounded-3xl border border-gray-100 hover:border-secondary/40 hover:shadow-2xl p-7 flex flex-col" style={d('.4s')}>
              <span className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
                <i data-lucide="truck" className="w-6 h-6 text-secondary group-hover:text-primary transition-colors" />
              </span>
              <h3 className="font-heading text-xl font-bold text-primary leading-tight mb-3">Plant Hire and Site Support</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Earthmoving equipment, manpower supply and site support services.
              </p>
              {/* Equipment list placeholder — paste your list here when ready */}
            </article>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-20 md:py-28 bg-primary text-white grain">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-14 reveal">
            <span className="text-secondary text-sm uppercase tracking-widest font-semibold">{c.why.eyebrow}</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mt-2">{c.why.title}<span className="text-secondary">{c.why.highlight}</span>{c.why.titleB}</h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto mt-4" />
            <p className="text-white/60 mt-5 text-sm">{c.why.subtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {c.why.items.map((w, i) => (
              <div key={i} className="reveal text-center" style={dl(i, 0.06)}>
                <i data-lucide={w.icon} className="w-11 h-11 text-secondary mx-auto mb-4" />
                <h3 className="font-heading text-lg font-bold mb-2">{w.title}</h3>
                <p className="text-white/60 text-sm">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section id="news" className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold"><span className="w-8 h-px bg-secondary/60" />{c.news.eyebrow}<span className="w-8 h-px bg-secondary/60" /></span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">{c.news.title}<span className="text-secondary italic">{c.news.highlight}</span></h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {c.news.items.map((n, i) => (
              <article key={i} className="card-lift group reveal flex flex-col" style={dl(i, 0.1)}>
                <div className="relative h-52 overflow-hidden">
                  <img src={n.image} alt={n.title} className="card-img h-full" />
                  <span className="absolute top-4 left-4 bg-primary text-secondary text-[11px] font-bold px-3 py-1 rounded-full">{n.category}</span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs text-gray-400 mb-2">{n.date}</p>
                  <h3 className="font-heading text-xl font-bold text-primary leading-snug mb-3 group-hover:text-secondaryDark transition-colors">{n.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-5">{n.excerpt}</p>
                  <a href={n.href} className="mt-auto inline-flex items-center gap-2 text-goldDeep text-sm font-bold group-hover:gap-3 transition-all">Read More <i data-lucide="arrow-right" className="w-4 h-4" /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-28 -left-28 w-[400px] h-[400px] bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">CONTACT</span>
        <div className="ct-dots absolute left-6 top-12 w-36 h-36 rounded-2xl hidden lg:block pointer-events-none" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold"><span className="w-8 h-px bg-secondary/60" />{c.contact.eyebrow}<span className="w-8 h-px bg-secondary/60" /></span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">{c.contact.title}<span className="text-secondary italic">{c.contact.highlight}</span></h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.contact.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {c.contact.offices.map((o, i) => (
              <div key={i} className={`ct-card reveal group rounded-2xl p-6 hover:-translate-y-1.5 transition-all duration-300 flex flex-col ${o.head ? 'bg-primary grain border border-primary text-white hover:shadow-2xl' : 'bg-white border border-gray-100 hover:border-secondary/50 hover:shadow-xl'}`} style={dl(i, 0.1)}>
                <div className="relative z-10 flex items-start justify-between mb-4">
                  <span className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-secondary transition-colors ${o.head ? 'bg-white/10 border border-white/15' : 'bg-secondary/10'}`}>
                    <i data-lucide={o.head ? 'building-2' : 'map-pin'} className={`w-6 h-6 group-hover:text-primary transition-colors ${o.head ? 'text-secondary' : 'text-secondaryDark'}`} />
                  </span>
                  <span className={`text-[10px] uppercase tracking-[0.18em] font-bold px-3 py-1.5 rounded-full ${o.head ? 'bg-secondary text-primary' : 'bg-light border border-gray-200 text-gray-500'}`}>{o.kind}</span>
                </div>
                <h3 className={`relative z-10 font-heading text-xl font-bold flex items-center gap-2 ${o.head ? '' : 'text-primary'}`}>{o.name} <span className="text-base" aria-hidden="true">{o.flag}</span></h3>
                <p className={`relative z-10 text-xs mb-4 ${o.head ? 'text-white/50' : 'text-gray-400'}`}>{o.address}</p>
                <div className="relative z-10 space-y-2.5 text-sm mb-5">
                  {o.phone && <a href={tel(o.phone)} className={`flex items-center gap-2.5 font-semibold transition-colors ${o.head ? 'text-white/85 hover:text-secondary' : 'text-gray-700 hover:text-goldDeep'}`}><i data-lucide="phone" className="w-4 h-4 text-secondary shrink-0" /> {o.phone}</a>}
                  {o.phone2 && <a href={tel(o.phone2)} className={`flex items-center gap-2.5 font-semibold transition-colors ${o.head ? 'text-white/85 hover:text-secondary' : 'text-gray-700 hover:text-goldDeep'}`}><i data-lucide="phone" className="w-4 h-4 text-secondary shrink-0" /> {o.phone2}</a>}
                  {o.email && <a href={`mailto:${o.email}`} className={`flex items-center gap-2.5 transition-colors break-all ${o.head ? 'text-white/70 hover:text-secondary' : 'text-gray-600 hover:text-goldDeep'}`}><i data-lucide="mail" className="w-4 h-4 text-secondary shrink-0" /> {o.email}</a>}
                  {o.hours && <p className="flex items-center gap-2.5 text-gray-500"><i data-lucide="clock" className="w-4 h-4 text-secondary shrink-0" /> {o.hours}</p>}
                </div>
                <a href={o.maps} target="_blank" rel="noopener noreferrer" className={`relative z-10 mt-auto pt-4 border-t flex items-center justify-between ${o.head ? 'border-white/15' : 'border-gray-100'}`}>
                  <span className={`font-semibold text-sm ${o.head ? 'text-secondary' : 'text-goldDeep'}`}>Get Directions</span>
                  <span className={`w-8 h-8 rounded-full border flex items-center justify-center group-hover:bg-secondary group-hover:border-secondary transition-all ${o.head ? 'border-white/30' : 'border-secondary/40'}`}><i data-lucide="arrow-up-right" className={`w-4 h-4 group-hover:text-primary transition-colors ${o.head ? 'text-secondary' : 'text-secondaryDark'}`} /></span>
                </a>
              </div>
            ))}
          </div>
          <div className="grid lg:grid-cols-5 gap-6 mb-14">
            <div className="ct-map reveal lg:col-span-3 relative rounded-3xl overflow-hidden border border-gray-100 shadow-md h-[380px] lg:h-auto lg:min-h-[480px]">
              <iframe src={`https://maps.google.com/maps?q=${encodeURIComponent(c.contact.mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`} className="absolute inset-0 w-full h-full" style={{ border: 0 }} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" title="RAHAM Group Head Office" />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-[270px] bg-white/95 backdrop-blur rounded-xl p-4 shadow-lg border border-gray-100 z-10">
                <p className="text-[10px] uppercase tracking-[0.2em] text-goldDeep font-bold mb-1">Head Office</p>
                <p className="text-sm font-bold text-primary">RAHAM Group Co. Ltd</p>
                <p className="text-xs text-gray-500 mb-2.5">{c.contact.mapQuery}</p>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.contact.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-goldDeep font-semibold text-xs hover:gap-2.5 transition-all">Open in Google Maps <i data-lucide="arrow-up-right" className="w-3.5 h-3.5" /></a>
              </div>
            </div>
            <div className="reveal lg:col-span-2 bg-white rounded-3xl p-7 border border-gray-100 shadow-sm flex flex-col" style={d('.15s')}>
              <h3 className="font-heading text-2xl font-bold text-primary mb-1">Reach the Group</h3>
              <p className="text-sm text-gray-500 mb-6">One inbox for all {subs.length} companies.</p>
              <div className="space-y-5 mb-6">
                <div className="flex gap-3.5 items-start">
                  <span className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0"><i data-lucide="mail" className="w-5 h-5 text-secondaryDark" /></span>
                  <div><p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold mb-0.5">General Enquiries</p><a href={`mailto:${mail}`} className="text-goldDeep font-bold hover:text-secondaryDark transition-colors break-all">{mail}</a></div>
                </div>
                <div className="flex gap-3.5 items-start">
                  <span className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0"><i data-lucide="clock" className="w-5 h-5 text-secondaryDark" /></span>
                  <div><p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold mb-0.5">Office Hours</p><p className="text-sm text-gray-600">{c.contact.hours1}<br />{c.contact.hours2}</p></div>
                </div>
                <div className="flex gap-3.5 items-start">
                  <span className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0"><i data-lucide="globe" className="w-5 h-5 text-secondaryDark" /></span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold mb-1.5">Follow Us</p>
                    <div className="flex gap-2">
                      <a href={c.contact.socials.linkedin} aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-light border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-secondary hover:border-secondary hover:text-primary hover:-translate-y-1 transition-all"><svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" /></svg></a>
                      <a href={c.contact.socials.facebook} aria-label="Facebook" className="w-9 h-9 rounded-full bg-light border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-secondary hover:border-secondary hover:text-primary hover:-translate-y-1 transition-all"><svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true"><path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22.336 22.336 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.355H7.332v3.209h2.753v8.202h3.312z" /></svg></a>
                      <a href={c.contact.socials.x} aria-label="X (Twitter)" className="w-9 h-9 rounded-full bg-light border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-secondary hover:border-secondary hover:text-primary hover:-translate-y-1 transition-all"><svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></a>
                      <a href={c.contact.socials.youtube} aria-label="YouTube" className="w-9 h-9 rounded-full bg-light border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-secondary hover:border-secondary hover:text-primary hover:-translate-y-1 transition-all"><svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true"><path d="M21.593 7.203a2.506 2.506 0 0 0-1.762-1.766C18.265 5.007 12 5 12 5s-6.264-.007-7.831.404a2.56 2.56 0 0 0-1.766 1.778c-.413 1.566-.417 4.814-.417 4.814s-.004 3.264.406 4.814c.23.857.905 1.534 1.763 1.765 1.582.43 7.83.437 7.83.437s6.265.007 7.831-.403a2.515 2.515 0 0 0 1.767-1.763c.414-1.565.417-4.812.417-4.812s.02-3.265-.407-4.831zM9.996 15.005l.005-6 5.207 3.005-5.212 2.995z" /></svg></a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-auto pt-5 border-t border-gray-100 grid gap-2.5">
                <a href={tel(head?.phone || '')} className="btn-shine bg-primary hover:bg-accent text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 text-sm"><i data-lucide="phone" className="w-4 h-4" /> Call Head Office</a>
                <a href={profile} {...profileExt} className="border border-secondary/50 text-goldDeep hover:bg-secondary/10 font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 text-sm"><i data-lucide="file-text" className="w-4 h-4" /> Request Company Profile</a>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-5 mb-8 reveal" aria-hidden="true">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-secondary/40" />
            <span className="text-goldDeep text-xs font-bold uppercase tracking-[0.25em] whitespace-nowrap">✦ &nbsp;Direct Subsidiary Contacts&nbsp; ✦</span>
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-secondary/40" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-14">
            {subs.map((s, i) => (
              <a key={i} href={`mailto:${s.email}`} className="reveal group bg-white rounded-xl p-4 border border-gray-100 hover:border-secondary/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center gap-2" style={dl(i, 0.06)}>
                <span className="w-10 h-10 rounded-lg bg-primary text-secondary font-heading font-bold flex items-center justify-center group-hover:bg-secondary group-hover:text-primary transition-colors">{s.letter}</span>
                <span className="text-xs font-semibold text-primary">{s.name}</span>
                <span className="text-[11px] text-gray-400 break-all group-hover:text-goldDeep transition-colors">{s.email}</span>
              </a>
            ))}
          </div>
          <div className="reveal bg-primary grain rounded-3xl p-8 md:p-10 relative overflow-hidden flex flex-col md:flex-row md:items-center gap-8 md:justify-between" style={d('.15s')}>
            <i data-lucide="landmark" className="absolute -bottom-8 -right-8 w-44 h-44 text-white/[0.05] rotate-12 pointer-events-none" aria-hidden="true" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/15 rounded-bl-full" aria-hidden="true" />
            <div className="relative z-10 max-w-xl">
              <span className="inline-flex items-center gap-2 text-secondary text-[11px] font-bold uppercase tracking-[0.2em] mb-3"><span className="w-6 h-px bg-secondary" /> Start a Conversation</span>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-2">Have a Project in Mind? <span className="text-secondary italic">Let&apos;s Talk.</span></h3>
              <p className="text-white/70 text-sm">Send us a message and we will route it to the right team, or call <a href={tel(head?.phone || '')} className="text-secondary font-semibold hover:text-white transition-colors">{head?.phone}</a> right now.</p>
            </div>
            <div className="relative z-10 shrink-0 flex flex-col sm:flex-row gap-3">
              <a href="/contact" className="btn-shine pulse-btn inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-lg">Send Us a Message <i data-lucide="send" className="w-4 h-4" /></a>
              <a href={profile} {...profileExt} className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition"><i data-lucide="file-text" className="w-4 h-4" /> Request Profile</a>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 relative overflow-hidden text-center">
        <img src={c.finalCta.image} alt="RAHAM Group skyline" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 reveal">
          <span className="text-secondary text-xs uppercase tracking-[0.25em] font-bold">{c.finalCta.eyebrow}</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mt-3 mb-5">{c.finalCta.titleA}<span className="text-secondary">{c.finalCta.highlight}</span>{c.finalCta.titleB}</h2>
          <p className="text-white/75 max-w-xl mx-auto mb-8 text-sm md:text-base">{c.finalCta.subtitle}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl">Contact Us Today <i data-lucide="arrow-right" className="w-4 h-4" /></a>
            <a href={`mailto:${mail}`} className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white text-white font-semibold px-7 py-3.5 rounded-xl transition"><i data-lucide="mail" className="w-4 h-4" /> {mail}</a>
          </div>
        </div>
      </section>
    </main>
  );
}