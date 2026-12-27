// app/company-profile/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { getCompanyProfileContent } from '@/lib/company-profile';
import DownloadButton from '@/components/company-profile/DownloadButton';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Company Profile · RAHAM Group',
  description:
    'Download the RAHAM Group company profile, capability statements and subsidiary brochures — engineering, construction, logistics, agriculture and mining across South Sudan and East Africa.',
  alternates: { canonical: 'https://www.rahamgroupcoltd.com/company-profile' },
};

const telHref = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`;

function fileCleanName(url: string) {
  try {
    const raw = decodeURIComponent(url.split('?')[0].split('/').pop() || 'document');
    const m = raw.match(/\.([a-zA-Z0-9]{2,6})$/);
    const ext = m ? m[0] : '';
    const base = ext ? raw.slice(0, -ext.length) : raw;
    const cleaned = base.replace(/^\d{10,}-/, '').replace(/-[A-Za-z0-9]{20,}$/, '');
    return `${cleaned || 'document'}${ext}`;
  } catch {
    return 'document';
  }
}

function fileExt(url: string) {
  const name = fileCleanName(url);
  const i = name.lastIndexOf('.');
  return i < 0 ? 'FILE' : name.slice(i + 1).toUpperCase();
}

function downloadNameFor(title: string, fileUrl: string) {
  const ext = fileExt(fileUrl).toLowerCase();
  const base = (title || 'document').trim().replace(/[\\/:*?"<>|]+/g, '-');
  if (ext && ext !== 'file' && !base.toLowerCase().endsWith(`.${ext}`)) {
    return `${base}.${ext}`;
  }
  return base;
}

export default async function CompanyProfilePage() {
  const c = await getCompanyProfileContent();

  const docs = c.documents.items.filter((d) => d.title || d.file || d.description);
  const primaryFile = docs.find((d) => d.file)?.file || '';
  const mailto = c.cta.email ? `mailto:${c.cta.email}` : '';

  const heroStats = c.hero.stats.filter((s) => s.value || s.label);
  const facts = c.overview.facts.filter((s) => s.value || s.label);
  const checks = c.overview.checks.filter(Boolean);
  const hasOverview =
    c.overview.body1 || c.overview.body2 || c.overview.body3 || c.overview.image || checks.length > 0 || facts.length > 0;

  return (
    <main>
      {/* ── HERO ── */}
      <section className="relative min-h-[75vh] flex items-end overflow-hidden bg-primary">
        <div className="absolute inset-0" aria-hidden="true">
          {c.hero.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={c.hero.image} alt="" className="w-full h-full object-cover opacity-35" />
          ) : null}
          <div className="hero-overlay absolute inset-0" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 md:py-32">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/70 hover:text-secondary text-sm font-semibold mb-6 transition-colors"
          >
            <i data-lucide="arrow-left" className="w-4 h-4" /> Back to RAHAM Group
          </Link>

          <div className="max-w-4xl">
            {c.hero.badge && (
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full mb-6 border border-white/20">
                <span className="w-2 h-2 bg-secondary rounded-full" />
                <span className="text-sm font-medium tracking-wide">{c.hero.badge}</span>
              </div>
            )}

            <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.02] mb-3">
              {c.hero.title || 'Company Profile'}
              {c.hero.titleHighlight ? <em className="text-secondary not-italic italic">{c.hero.titleHighlight}</em> : null}
            </h1>

            {c.hero.subtitle && (
              <p className="font-heading text-2xl md:text-3xl text-white/80 italic mb-6">{c.hero.subtitle}</p>
            )}

            {c.hero.intro && (
              <p className="text-base md:text-lg text-white/85 max-w-3xl mb-8 leading-relaxed">{c.hero.intro}</p>
            )}

            <div className="flex flex-wrap gap-4 mb-12">
              {primaryFile ? (
                <DownloadButton
                  href={primaryFile}
                  fileName={downloadNameFor(c.hero.ctaPrimary || 'RAHAM-Company-Profile', primaryFile)}
                  className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl"
                >
                  <i data-lucide="download" className="w-5 h-5" /> {c.hero.ctaPrimary || 'Download Company Profile'}
                </DownloadButton>
              ) : (
                <a
                  href="#documents"
                  className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl"
                >
                  {c.hero.ctaPrimary || 'Download Company Profile'} <i data-lucide="arrow-right" className="w-5 h-5" />
                </a>
              )}

              <a
                href="#documents"
                className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition backdrop-blur-sm"
              >
                {c.hero.ctaSecondary || 'View documents'}
              </a>
            </div>

            {heroStats.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/20">
                {heroStats.map((s, i) => (
                  <div key={i}>
                    <div className="font-heading text-3xl md:text-4xl font-bold text-secondary leading-none">
                      {s.value}
                      {s.suffix ?? ''}
                    </div>
                    <div className="text-[10px] text-white/70 uppercase tracking-wider mt-2">{s.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      {hasOverview && (
        <section className="py-20 md:py-28 bg-white relative overflow-hidden scroll-mt-24">
          <div className="absolute -top-28 -right-28 w-[480px] h-[480px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <span
            className="absolute top-8 right-0 font-heading font-bold text-[170px] leading-none text-primary/[0.035] select-none pointer-events-none hidden xl:block"
            aria-hidden="true"
          >
            PROFILE
          </span>

          <div className="max-w-7xl mx-auto px-6 relative">
            <div className={`grid gap-12 lg:gap-16 items-center ${c.overview.image ? 'lg:grid-cols-2' : ''}`}>
              {c.overview.image && (
                <div className="reveal relative pb-14 lg:pr-8">
                  <div className="overflow-hidden rounded-[2rem] shadow-2xl group/abt relative z-10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.overview.image}
                      alt="RAHAM Group operations"
                      className="w-full h-[420px] md:h-[560px] object-cover transition-transform duration-700 group-hover/abt:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              )}

              <div className="reveal">
                {c.overview.label && (
                  <span className="inline-flex items-center gap-3 text-goldDeep font-semibold text-sm uppercase tracking-widest">
                    <span className="w-8 h-px bg-secondary" /> {c.overview.label}
                  </span>
                )}

                <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-5 leading-tight">
                  {c.overview.title}
                  {c.overview.titleHighlight ? (
                    <em className="text-secondary not-italic font-heading italic">{c.overview.titleHighlight}</em>
                  ) : null}
                </h2>

                <div className="w-16 h-1 bg-secondary rounded mb-6" />

                {c.overview.body1 && (
                  <p className="text-gray-600 leading-relaxed mb-4 text-base md:text-lg">{c.overview.body1}</p>
                )}
                {c.overview.body2 && <p className="text-gray-600 leading-relaxed mb-4">{c.overview.body2}</p>}
                {c.overview.body3 && <p className="text-gray-600 leading-relaxed mb-6">{c.overview.body3}</p>}

                {checks.length > 0 && (
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {checks.map((k, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 bg-light/80 rounded-lg px-3 py-2.5 border border-gray-100 hover:border-secondary/40 transition-colors"
                      >
                        <span className="w-6 h-6 rounded-md bg-secondary/10 flex items-center justify-center shrink-0">
                          <i data-lucide="check" className="w-3.5 h-3.5 text-secondaryDark" />
                        </span>
                        <span className="text-xs text-gray-600">{k}</span>
                      </div>
                    ))}
                  </div>
                )}

                {facts.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-gray-100">
                    {facts.map((f, i) => (
                      <div key={i}>
                        <div className="font-heading text-3xl font-bold text-secondary leading-none">
                          {f.value}
                          {f.suffix ?? ''}
                        </div>
                        <div className="text-[10px] text-gray-500 uppercase tracking-wider mt-2">{f.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── CAPABILITIES ── */}
      {c.capabilities.items.length > 0 && (
        <section className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-[440px] h-[440px] bg-secondary/[0.06] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="max-w-7xl mx-auto px-6 relative">
            <div className="text-center max-w-3xl mx-auto mb-14 reveal">
              {c.capabilities.label && (
                <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
                  <span className="w-8 h-px bg-secondary/60" />
                  {c.capabilities.label}
                  <span className="w-8 h-px bg-secondary/60" />
                </span>
              )}
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
                {c.capabilities.title}
                {c.capabilities.titleHighlight ? (
                  <span className="text-secondary italic">{c.capabilities.titleHighlight}</span>
                ) : null}
              </h2>
              <div className="w-16 h-1 bg-secondary rounded mx-auto" />
              {c.capabilities.subtitle && <p className="text-gray-600 mt-5">{c.capabilities.subtitle}</p>}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {c.capabilities.items.map((cap, i) => (
                <div
                  key={i}
                  className="reveal group bg-white rounded-2xl p-7 border border-gray-100 hover:border-secondary/50 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                >
                  <span className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-5 group-hover:bg-secondary transition-colors">
                    <i
                      data-lucide={cap.icon || 'shield'}
                      className="w-6 h-6 text-secondaryDark group-hover:text-primary transition-colors"
                    />
                  </span>
                  <h3 className="font-heading text-xl font-bold text-primary mb-2">{cap.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 flex-1">{cap.desc}</p>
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
      )}

      {/* ── DOCUMENTS / DOWNLOADS ── */}
      <section id="documents" className="py-20 md:py-28 bg-light scroll-mt-24 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[440px] h-[440px] bg-secondary/[0.07] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-28 -left-28 w-[420px] h-[420px] bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <span
          className="absolute top-6 right-0 font-heading font-bold text-[150px] leading-none text-primary/[0.03] select-none pointer-events-none hidden xl:block"
          aria-hidden="true"
        >
          DOCS
        </span>

        <div className="max-w-7xl mx-auto px-6 relative">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            {c.documents.label && (
              <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
                <span className="w-8 h-px bg-secondary/60" />
                {c.documents.label}
                <span className="w-8 h-px bg-secondary/60" />
              </span>
            )}
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {c.documents.title}
              {c.documents.titleHighlight ? (
                <span className="text-secondary italic">{c.documents.titleHighlight}</span>
              ) : null}
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
            {c.documents.subtitle && <p className="text-gray-600 mt-5">{c.documents.subtitle}</p>}

            {docs.length > 0 && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white border border-gray-200 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-gray-500 shadow-sm">
                <i data-lucide="folder-open" className="w-3.5 h-3.5 text-secondaryDark" />
                {docs.length} {docs.length === 1 ? 'Document' : 'Documents'} Available
              </div>
            )}
          </div>

          {docs.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-gray-200 bg-white p-12 text-center max-w-xl mx-auto shadow-sm">
              <span className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-light border border-gray-100 flex items-center justify-center">
                <i data-lucide="file-text" className="w-8 h-8 text-gray-300" />
              </span>
              <p className="font-heading text-xl font-bold text-primary mb-2">Documents coming soon</p>
              <p className="text-sm text-gray-500 max-w-md mx-auto">
                Company profile brochures and capability statements will be published here shortly.
              </p>
            </div>
          ) : (
            <div
              className={`grid gap-6 ${
                docs.length === 1
                  ? 'max-w-2xl mx-auto grid-cols-1'
                  : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {docs.map((doc, i) => {
                const ext = doc.file ? fileExt(doc.file) : '';
                const clean = doc.file ? fileCleanName(doc.file) : '';
                const dlName = doc.file ? downloadNameFor(doc.title || 'document', doc.file) : '';
                return (
                  <article
                    key={i}
                    className={`reveal group relative bg-white rounded-[2rem] border border-gray-100 hover:border-secondary/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden ${
                      docs.length === 1 ? 'p-8 md:p-10' : 'p-7'
                    }`}
                  >
                    {/* subtle top gold line */}
                    <span
                      className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-secondaryDark via-secondary to-secondaryDark opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute -top-4 -right-2 font-heading font-bold text-[86px] leading-none text-primary/[0.04] select-none pointer-events-none group-hover:text-secondary/10 transition-colors"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <div className="flex items-start justify-between gap-3 mb-5">
                      <span
                        className={`rounded-2xl bg-primary text-secondary flex items-center justify-center shadow-md shrink-0 group-hover:bg-secondary group-hover:text-primary transition-colors ${
                          docs.length === 1 ? 'w-16 h-16' : 'w-14 h-14'
                        }`}
                      >
                        <i data-lucide="file-text" className={docs.length === 1 ? 'w-8 h-8' : 'w-7 h-7'} />
                      </span>

                      <div className="flex flex-wrap gap-1.5 justify-end">
                        {doc.category && (
                          <span className="text-[10px] uppercase tracking-wider bg-secondary/10 border border-secondary/30 text-goldDeep font-bold px-2.5 py-1 rounded-full">
                            {doc.category}
                          </span>
                        )}
                        {doc.date && (
                          <span className="text-[10px] uppercase tracking-wider bg-light border border-gray-200 text-gray-500 font-semibold px-2.5 py-1 rounded-full">
                            {doc.date}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3
                      className={`font-heading font-bold text-primary mb-2 leading-snug ${
                        docs.length === 1 ? 'text-2xl md:text-3xl' : 'text-xl'
                      }`}
                    >
                      {doc.title || 'Company document'}
                    </h3>

                    {doc.description && (
                      <p className="text-sm text-gray-600 leading-relaxed mb-5 flex-1">{doc.description}</p>
                    )}

                    {doc.file && (
                      <div className="mb-5 flex items-center gap-2.5 rounded-xl bg-light border border-gray-100 px-3.5 py-2.5">
                        <i data-lucide="paperclip" className="w-4 h-4 text-secondaryDark shrink-0" />
                        <span className="text-xs font-semibold text-gray-600 truncate">{clean}</span>
                        {ext && (
                          <span className="ml-auto shrink-0 rounded-md bg-primary text-secondary text-[10px] font-extrabold px-2 py-0.5 tracking-wider">
                            {ext}
                          </span>
                        )}
                      </div>
                    )}

                    {doc.file ? (
                      <div className="mt-auto flex items-center gap-2.5 pt-1">
                        <DownloadButton
                          href={doc.file}
                          fileName={dlName}
                          className="flex-1 inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-5 py-3.5 rounded-xl transition shadow-md"
                        >
                          <i data-lucide="download" className="w-4 h-4" /> Download
                        </DownloadButton>

                        <a
                          href={doc.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Preview document"
                          aria-label={`Preview ${doc.title || 'document'}`}
                          className="w-12 h-12 shrink-0 rounded-xl border border-gray-200 hover:border-secondary hover:bg-secondary/10 flex items-center justify-center text-primary transition"
                        >
                          <i data-lucide="eye" className="w-4 h-4" />
                        </a>
                      </div>
                    ) : (
                      <span className="mt-auto inline-flex items-center justify-center gap-2 border border-gray-200 text-gray-400 font-semibold px-5 py-3.5 rounded-xl">
                        Available soon
                      </span>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 md:py-32 overflow-hidden text-center scroll-mt-24">
        {c.cta.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={c.cta.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        ) : null}
        <div className="absolute inset-0 bg-primary/88" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 reveal">
          <span className="text-secondary text-xs uppercase tracking-[0.25em] font-bold">RAHAM Group</span>

          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mt-3 mb-5">
            {c.cta.title}
            {c.cta.titleHighlight ? <span className="text-secondary italic">{c.cta.titleHighlight}</span> : null}
          </h2>

          {c.cta.body && <p className="text-white/80 max-w-xl mx-auto mb-10 text-base md:text-lg">{c.cta.body}</p>}

          <div className="flex flex-wrap justify-center gap-4">
            {mailto && (
              <a
                href={mailto}
                className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl"
              >
                <i data-lucide="mail" className="w-5 h-5" /> Email us
              </a>
            )}

            {c.cta.phone && (
              <a
                href={telHref(c.cta.phone)}
                className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white text-white font-semibold px-7 py-3.5 rounded-xl transition"
              >
                <i data-lucide="phone" className="w-5 h-5" /> {c.cta.phone}
              </a>
            )}
          </div>

          {c.cta.address && <p className="mt-6 text-sm text-white/60">{c.cta.address}</p>}
        </div>
      </section>
    </main>
  );
}