// app/contact/page.tsx
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { getContactContent } from '@/lib/contact';
import QuoteForm from '@/components/contact/QuoteForm';
import { MapPanel, FaqList, CopyEmail } from '@/components/contact/ContactWidgets';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact · RAHAM Group',
  description:
    'Contact RAHAM Group — head office at City Mall, Airport Road, Juba. Call our desks, get directions, or request a scoped quote across engineering, logistics, agriculture and mining.',
  alternates: { canonical: 'https://www.rahamgroupcoltd.com/contact' },
};

const d = (v: string) => ({ '--d': v } as CSSProperties);
const telHref = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`;
const parseLine = (l: string) => {
  const i = l.indexOf(':');
  if (i > -1) return { label: l.slice(0, i).trim(), number: l.slice(i + 1).trim() };
  return { label: 'Direct line', number: l.trim() };
};

export default async function ContactPage() {
  const c = await getContactContent();
  const hq = c.offices.items[0];
  const visitPoints = c.visit.points.filter(Boolean);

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
              <a href="#quote" className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl">
                {c.hero.ctaPrimary} <i data-lucide="arrow-right" className="w-5 h-5" />
              </a>
              <a href={telHref(c.cta.phone)} className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition backdrop-blur-sm">
                <i data-lucide="phone" className="w-5 h-5" /> {c.hero.ctaSecondary}
              </a>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/20">
              {c.hero.stats.map((s, i) => (
                <div key={i}>
                  <div className="font-heading text-3xl md:text-4xl font-bold text-secondary leading-none">{s.value}{s.suffix ?? ''}</div>
                  <div className="text-[10px] text-white/70 uppercase tracking-wider mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── OFFICE CARDS ── */}
      <section id="offices" className="py-20 md:py-28 bg-white scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">CITIES</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.offices.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.offices.title}<span className="text-secondary italic">{c.offices.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.offices.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {c.offices.items.map((o, i) => (
              <article key={i} style={d(`${i * 0.1}s`)}
                className="reveal group bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:border-secondary/50 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col">
                <div className="relative bg-gradient-to-br from-primary to-accent p-6 text-white overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary/15 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />
                  <div className="flex items-start justify-between gap-3 relative">
                    <div className="flex items-center gap-3.5">
                      <span className="text-4xl leading-none" aria-hidden="true">{o.flag}</span>
                      <div>
                        <h3 className="font-heading text-2xl font-bold leading-none">{o.city}</h3>
                        <p className="text-[11px] uppercase tracking-widest text-white/70 mt-1.5">{o.country}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary text-primary px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider shadow">
                      {i === 0 && <i data-lucide="star" className="w-3 h-3" />} {o.role}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="space-y-2.5 mb-4">
                    <p className="flex items-start gap-2.5 text-sm text-gray-600">
                      <i data-lucide="map-pin" className="w-4 h-4 text-secondaryDark shrink-0 mt-0.5" /> {o.address}
                    </p>
                    <p className="flex items-start gap-2.5 text-sm text-gray-600">
                      <i data-lucide="clock" className="w-4 h-4 text-secondaryDark shrink-0 mt-0.5" /> {o.hours}
                    </p>
                    {o.note && <p className="text-xs text-gray-400 italic pl-6.5">{o.note}</p>}
                  </div>

                  <div className="space-y-2 mb-4">
                    {o.phones.filter(Boolean).map((line, x) => {
                      const p = parseLine(line);
                      return (
                        <a key={x} href={telHref(p.number)}
                          className="group/tel flex items-center gap-3 rounded-xl border border-gray-100 bg-light/70 px-4 py-3 hover:border-secondary/50 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                          <span className="relative w-9 h-9 shrink-0" aria-hidden="true">
                            <span className="absolute inset-0 rounded-full bg-secondary/15 group-hover/tel:bg-secondary/30 transition-colors duration-300" />
                            <span className="absolute inset-[4px] rounded-full bg-secondary flex items-center justify-center shadow-sm group-hover/tel:scale-110 transition-transform duration-300">
                              <i data-lucide="phone" className="w-3.5 h-3.5 text-primary" />
                            </span>
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="block text-[9px] uppercase tracking-widest text-gray-400 font-bold">{p.label}</span>
                            <span className="block text-sm font-bold text-primary group-hover/tel:text-secondaryDark transition-colors">{p.number}</span>
                          </span>
                          <i data-lucide="arrow-up-right" className="w-4 h-4 text-gray-300 group-hover/tel:text-secondaryDark transition-colors" />
                        </a>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {o.emails.filter(Boolean).map((em, x) => (
                      <a key={x} href={`mailto:${em}`}
                        className="inline-flex items-center gap-1.5 text-[11px] bg-light border border-gray-200 text-gray-600 px-2.5 py-1.5 rounded-full hover:border-secondary hover:text-primary hover:bg-secondary/10 transition">
                        <i data-lucide="mail" className="w-3 h-3 text-secondaryDark" /> {em}
                      </a>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2.5">
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery || o.city)}`}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-xs font-bold text-primary hover:bg-secondaryDark transition shadow-sm">
                      <i data-lucide="navigation" className="w-3.5 h-3.5" /> Directions
                    </a>
                    {o.emails.filter(Boolean)[0] && (
                      <a href={`mailto:${o.emails.filter(Boolean)[0]}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-gray-500 hover:border-secondary hover:text-primary hover:bg-secondary/10 transition">
                        <i data-lucide="mail" className="w-3.5 h-3.5" /> Email desk
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAP & VISIT ── */}
      <section id="visit" className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 left-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">JUBA</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.visit.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.visit.title}<span className="text-secondary italic">{c.visit.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.visit.subtitle}</p>
          </div>

          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
            <div className="reveal">
              <MapPanel embedUrl={c.visit.embedUrl} title={c.visit.mapTitle} mapQuery={hq?.mapQuery || 'Juba, South Sudan'} />
            </div>

            <div className="reveal lg:sticky lg:top-28 space-y-5" style={d('.15s')}>
              <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-6 md:p-7">
                <h3 className="font-heading text-xl font-bold text-primary mb-1">Plan your visit</h3>
                <div className="w-10 h-1 bg-secondary rounded mb-4" />
                {hq && (
                  <div className="space-y-2 mb-5">
                    <p className="flex items-start gap-2.5 text-sm text-gray-600">
                      <i data-lucide="map-pin" className="w-4 h-4 text-secondaryDark shrink-0 mt-0.5" /> {hq.address}
                    </p>
                    <p className="flex items-start gap-2.5 text-sm text-gray-600">
                      <i data-lucide="clock" className="w-4 h-4 text-secondaryDark shrink-0 mt-0.5" /> {hq.hours}
                    </p>
                  </div>
                )}
                <ul className="space-y-2">
                  {visitPoints.map((pt, i) => (
                    <li key={i} className="group/tick flex items-center gap-3 rounded-xl border border-gray-100 bg-light/70 px-3.5 py-2.5 hover:border-secondary/50 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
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
              </div>

              <div className="bg-primary rounded-[2rem] p-6 text-white shadow-xl">
                <p className="text-[10px] uppercase tracking-[0.25em] text-secondary font-bold mb-3">Call before you visit</p>
                <div className="space-y-2.5">
                  {[c.cta.phone, c.cta.phone2].filter(Boolean).map((n, i) => (
                    <a key={i} href={telHref(n)}
                      className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3 hover:border-secondary/50 hover:bg-white/10 transition">
                      <i data-lucide="phone" className="w-4 h-4 text-secondary" />
                      <span className="font-bold text-sm">{n}</span>
                    </a>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2.5 mt-4">
                  <a href={`mailto:${c.cta.email}`} className="text-xs text-white/70 hover:text-secondary transition inline-flex items-center gap-1.5">
                    <i data-lucide="mail" className="w-3.5 h-3.5" /> {c.cta.email}
                  </a>
                  <CopyEmail email={c.cta.email} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── QUOTE FORM ── */}
      <section id="quote" className="py-20 md:py-28 bg-white scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">QUOTE</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.form.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.form.title}<span className="text-secondary italic">{c.form.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.form.subtitle}</p>
          </div>

          <div className="grid lg:grid-cols-[1fr_1.5fr] gap-8 items-start">
            <div className="reveal lg:sticky lg:top-28 space-y-5">
              <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5">
                <p className="flex items-center gap-2.5 text-sm font-bold text-sky-800 mb-1.5">
                  <i data-lucide="timer" className="w-4 h-4" /> One working day
                </p>
                <p className="text-xs text-sky-700 leading-relaxed">
                  Every quote request is routed to the right subsidiary desk the same morning it arrives — with a scope, a cost view and next steps.
                </p>
              </div>

              <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-6">
                <h3 className="font-heading text-lg font-bold text-primary mb-4">What happens next</h3>
                <ol className="space-y-4">
                  {['We read the brief and route it to the right team', 'You get a scoped reply with a cost view', 'We schedule a call or site visit to close details'].map((s, i) => (
                    <li key={i} className="flex items-start gap-3.5">
                      <span className="shrink-0 w-8 h-8 rounded-full bg-primary text-secondary font-heading text-sm font-bold flex items-center justify-center border-2 border-secondary/30">
                        {i + 1}
                      </span>
                      <span className="text-sm text-gray-600 leading-snug pt-1.5">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-light rounded-[2rem] border border-gray-100 p-6">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-3">Rather write directly?</p>
                <a href={`mailto:${c.cta.email}`} className="flex items-center gap-2.5 text-sm font-bold text-primary hover:text-secondaryDark transition mb-3">
                  <i data-lucide="mail" className="w-4 h-4 text-secondaryDark" /> {c.cta.email}
                </a>
                <div className="flex flex-wrap gap-2.5">
                  <a href={telHref(c.cta.phone)} className="inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-xs font-bold text-primary hover:bg-secondaryDark transition shadow-sm">
                    <i data-lucide="phone" className="w-3.5 h-3.5" /> {c.cta.phone}
                  </a>
                  <CopyEmail email={c.cta.email} />
                </div>
              </div>
            </div>

            <div className="reveal" style={d('.15s')}>
              <QuoteForm settings={c.form} fallbackEmail={c.cta.email} />
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT LINES ── */}
      <section id="directory" className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <span className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">DESKS</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.directory.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.directory.title}<span className="text-secondary italic">{c.directory.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.directory.subtitle}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {c.directory.items.map((dl, i) => (
              <article key={i} style={d(`${i * 0.1}s`)}
                className="reveal group bg-white rounded-3xl border border-gray-100 p-6 hover:border-secondary/50 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
                <span className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <i data-lucide={dl.icon} className="w-6 h-6 text-secondaryDark" />
                </span>
                <h3 className="font-heading text-lg font-bold text-primary mb-1.5">{dl.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">{dl.desc}</p>
                <a href={`mailto:${dl.email}`}
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-primary hover:border-secondary hover:bg-secondary/10 transition break-all">
                  <i data-lucide="mail" className="w-3.5 h-3.5 text-secondaryDark shrink-0" /> {dl.email}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-20 md:py-28 bg-white scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span className="absolute top-6 left-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block" aria-hidden="true">ANSWERS</span>
        <div className="max-w-3xl mx-auto px-6 relative">
          <div className="text-center mb-12 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />{c.faq.label}<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.faq.title}<span className="text-secondary italic">{c.faq.titleHighlight}</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            <p className="text-gray-600 mt-5">{c.faq.subtitle}</p>
          </div>
          <FaqList items={c.faq.items} />
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section className="relative py-20 md:py-28 overflow-hidden text-center bg-primary grain scroll-mt-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.cta.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-accent/95" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 reveal">
          <span className="text-secondary text-xs uppercase tracking-[0.25em] font-bold">RAHAM Group · Head Office</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mt-3 mb-5">
            {c.cta.title}<span className="text-secondary italic">{c.cta.titleHighlight}</span>
          </h2>
          <p className="text-white/80 max-w-xl mx-auto mb-10 text-base md:text-lg">{c.cta.body}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={telHref(c.cta.phone)} className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl">
              <i data-lucide="phone" className="w-5 h-5" /> {c.cta.phone}
            </a>
            {c.cta.phone2 && (
              <a href={telHref(c.cta.phone2)} className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition">
                <i data-lucide="phone" className="w-5 h-5" /> {c.cta.phone2}
              </a>
            )}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/60">
            <span className="inline-flex items-center gap-2">
              <i data-lucide="map-pin" className="w-4 h-4" /> {c.cta.address}
            </span>
            <a href={`mailto:${c.cta.email}`} className="inline-flex items-center gap-2 hover:text-secondary transition">
              <i data-lucide="mail" className="w-4 h-4" /> {c.cta.email}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}