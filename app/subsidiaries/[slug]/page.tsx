// app/subsidiaries/[slug]/page.tsx
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const d = (v: string) => ({ '--d': v } as CSSProperties);

type Cap = { icon: string; title: string; desc: string };
type Stat = { value: string; label: string };
type Proj = { title: string; location: string; period: string; desc: string; image: string; tags: string[] };
type Company = {
  letter: string; name: string; legal: string; industry: string; intro: string;
  heroImage: string; overviewTitle: string; overviewBody: string; overviewImage: string;
  checks: string[]; caps: Cap[]; stats: Stat[]; projects: Proj[];
  email: string; phone: string; ctaTitle: string; ctaBody: string;
};

const U = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const COMPANIES: Record<string, Company> = {
  'ayiikos-engineering': {
    letter: 'A', name: 'Ayiikos Engineering', legal: 'Ayiikos Engineering Co. Ltd',
    industry: 'Construction · Oil & Gas Support',
    intro: 'Ayiikos Engineering delivers infrastructure, civil works and oil & gas support services across South Sudan, built on safety, precision and on-time delivery.',
    heroImage: U('photo-1541888946425-d81bb19240f5', 1800),
    overviewTitle: 'Engineering that holds its line.',
    overviewBody: 'From highway rehabilitation to oilfield site preparation, Ayiikos plans, builds and hands over to international standards. Every project runs on certified plant, disciplined HSE practice and transparent progress reporting.',
    overviewImage: U('photo-1504307651254-35680f356dfd', 1200),
    checks: ['International HSE standards on every site', 'Certified plant and heavy equipment fleet', 'Local workforce development and training', 'Transparent progress reporting'],
    caps: [
      { icon: 'hard-hat', title: 'Civil & Infrastructure', desc: 'Roads, drainage, bridges and earthworks delivered to specification.' },
      { icon: 'wrench', title: 'Plant Hire & Leasing', desc: 'Construction and heavy equipment available with operators and maintenance.' },
      { icon: 'flame', title: 'Oil & Gas Support', desc: 'Site preparation, base camps and logistics for international operators.' },
      { icon: 'pencil-ruler', title: 'Design & Supervision', desc: 'Feasibility, design review and independent site supervision.' },
    ],
    stats: [{ value: '192', label: 'KM Highway Built' }, { value: '2.4M', label: 'Man-Hours' }, { value: '0', label: 'LTI Recorded' }],
    projects: [
      { title: 'Juba–Nimule Highway Rehabilitation', location: 'Juba to Nimule, South Sudan', period: '2023 to 2025', desc: 'Complete rehabilitation of 192 km of critical national trade corridor, including earthworks, pavement, drainage and bridge works.', image: U('photo-1541888946425-d81bb19240f5', 1000), tags: ['Earthworks', 'Asphalt Paving', 'Bridge Works'] },
      { title: 'Upper Nile Oilfield Support Services', location: 'Upper Nile, South Sudan', period: 'Ongoing since 2022', desc: 'Site preparation, base camp construction, heavy equipment mobilization and HSE-compliant site operations for international operators.', image: U('photo-1582486225653-d0ed59b00db9', 1000), tags: ['Site Prep', 'Base Camps', 'Plant Hire'] },
    ],
    email: 'info-ayiikos@rahamgroupcoltd.com', phone: '+211 927 027 056',
    ctaTitle: 'Put a delivery team on your project.',
    ctaBody: 'Tell us the scope and the site. Ayiikos will return a feasibility view, a timeline and a priced proposal.',
  },
  'hiba-general-trading': {
    letter: 'H', name: 'Hiba General Trading', legal: 'Hiba General Trading Co. Ltd',
    industry: 'Humanitarian Supply · Logistics',
    intro: 'Hiba General Trading provides compliant procurement, relief sourcing and last-mile logistics for NGOs and UN agencies operating across the region.',
    heroImage: U('photo-1593113598332-cd288d649433', 1800),
    overviewTitle: 'Supply that reaches the last mile.',
    overviewBody: 'Hiba sources, consolidates and delivers relief and programme goods under institutional frameworks. Documentation, traceability and delivery confirmation are part of every contract.',
    overviewImage: U('photo-1578575437130-527eed3abbec', 1200),
    checks: ['NGO and UN compliant sourcing', 'Full documentation and traceability', 'Secure warehousing options', 'Delivery confirmation and reporting'],
    caps: [
      { icon: 'package', title: 'Compliant Procurement', desc: 'Relief items, programme goods and supply kits sourced to specification.' },
      { icon: 'truck', title: 'Last-Mile Logistics', desc: 'Regional freight and field delivery across South Sudan and East Africa.' },
      { icon: 'warehouse', title: 'Warehousing & Storage', desc: 'Secure, monitored storage with stock reporting.' },
      { icon: 'clipboard-check', title: 'Documentation & Reporting', desc: 'Framework-agreement paperwork, waybills and delivery certificates.' },
    ],
    stats: [{ value: '40+', label: 'Institutional Clients' }, { value: '12k', label: 'Tonnes Supplied' }, { value: '48h', label: 'Emergency Mobilisation' }],
    projects: [
      { title: 'Regional Relief Supply Framework', location: 'Juba and field sites, South Sudan', period: '2023 to 2025', desc: 'Multi-year supply framework delivering relief and programme goods with full traceability and delivery confirmation.', image: U('photo-1593113598332-cd288d649433', 1000), tags: ['Procurement', 'Relief Supply', 'Reporting'] },
      { title: 'Cross-Border NGO Framework Agreements', location: 'Kigali & Nairobi coordination', period: 'Ongoing', desc: 'Framework agreements supporting rapid procurement and onward logistics for regional NGO programmes.', image: U('photo-1578575437130-527eed3abbec', 1000), tags: ['Framework', 'Logistics'] },
    ],
    email: 'info-hiba@rahamgroupcoltd.com', phone: '+211 927 027 056',
    ctaTitle: 'Start a compliant supply conversation.',
    ctaBody: 'Share your commodity list and delivery points. Hiba will confirm sourcing, lead times and documentation.',
  },
  'mocha-enterprises': {
    letter: 'M', name: 'Mocha Enterprises', legal: 'Mocha Enterprises Co. Ltd',
    industry: 'Import / Export · Investment',
    intro: 'Mocha Enterprises handles import/export services and investment facilitation, connecting East African markets to global suppliers and buyers.',
    heroImage: U('photo-1578575437130-527eed3abbec', 1800),
    overviewTitle: 'Trade that moves in both directions.',
    overviewBody: 'Mocha manages cross-border shipments, market entry and partner matchmaking for businesses entering or exporting from East Africa. One counterparty handles freight, paperwork and compliance.',
    overviewImage: U('photo-1486406146926-c627a92ad1ab', 1200),
    checks: ['End-to-end freight and customs handling', 'Market entry and partner matchmaking', 'Trade documentation and compliance', 'Regional and international trade lanes'],
    caps: [
      { icon: 'ship', title: 'Cross-Border Trade', desc: 'Import and export management across regional and international lanes.' },
      { icon: 'globe', title: 'Market Entry Support', desc: 'Local registration guidance, logistics setup and first-shipment support.' },
      { icon: 'handshake', title: 'Investment Facilitation', desc: 'Introductions, due-diligence support and deal coordination.' },
      { icon: 'file-text', title: 'Trade Documentation', desc: 'Certificates, permits and customs paperwork handled end to end.' },
    ],
    stats: [{ value: '3', label: 'Countries' }, { value: '25+', label: 'Trade Lanes' }, { value: '100%', label: 'Compliance Record' }],
    projects: [
      { title: 'East Africa Trade Corridor Programme', location: 'Mombasa – Juba – Kigali', period: '2022 to 2025', desc: 'Coordinated import/export programme moving goods across the northern and central corridors with consolidated customs handling.', image: U('photo-1578575437130-527eed3abbec', 1000), tags: ['Import / Export', 'Customs'] },
      { title: 'Investment Matchmaking Mandates', location: 'Regional', period: 'Ongoing', desc: 'Facilitation mandates connecting international investors with vetted regional partners and opportunities.', image: U('photo-1486406146926-c627a92ad1ab', 1000), tags: ['Investment', 'Advisory'] },
    ],
    email: 'info-mocha@rahamgroupcoltd.com', phone: '+211 927 027 056',
    ctaTitle: 'Open a trade lane with confidence.',
    ctaBody: 'Tell Mocha what you buy or sell and where. You will get a routing, a cost view and a documentation plan.',
  },
  'rabbai-agro': {
    letter: 'R', name: 'Rabbai Agro', legal: 'Rabbai Agro Co. Ltd',
    industry: 'Agriculture · Livestock · Agro-processing',
    intro: 'Rabbai Agro runs mechanized crop farming, livestock and agro-processing operations that strengthen food security and add local value to regional abundance.',
    heroImage: U('photo-1625246333195-78d9c38ad449', 1800),
    overviewTitle: 'Farming at scale, value on site.',
    overviewBody: 'Rabbai combines mechanized production with irrigation and an on-site processing unit, so harvest becomes saleable product without leaving the region. Community programmes extend mechanization and market access to smallholders.',
    overviewImage: U('photo-1500937386664-56d1dfef3854', 1200),
    checks: ['Mechanized, GPS-guided operations', 'Irrigated, climate-resilient production', 'On-site agro-processing', 'Smallholder community programmes'],
    caps: [
      { icon: 'wheat', title: 'Mechanized Crop Farming', desc: 'Grain and cash-crop production at commercial scale.' },
      { icon: 'droplets', title: 'Irrigation Infrastructure', desc: 'Water management that de-risks the growing season.' },
      { icon: 'factory', title: 'Agro-Processing', desc: 'Milling and processing that captures value on site.' },
      { icon: 'sprout', title: 'Community Programmes', desc: 'Mechanization, seed quality and market access for smallholders.' },
    ],
    stats: [{ value: '2,500', label: 'Hectares' }, { value: '4', label: 'Crop Types' }, { value: '180+', label: 'Local Jobs' }],
    projects: [
      { title: 'Renk Commercial Grain Farm', location: 'Renk, Upper Nile, South Sudan', period: 'Operational since 2024', desc: 'Fully irrigated, mechanized grain and cash-crop farm with an on-site agro-processing unit.', image: U('photo-1625246333195-78d9c38ad449', 1000), tags: ['Mechanized Farming', 'Irrigation'] },
      { title: 'Central Equatoria Community Farming Initiative', location: 'Central Equatoria, South Sudan', period: '2025', desc: 'Programme supporting smallholder farmers with mechanization, seed quality and market access.', image: U('photo-1500937386664-56d1dfef3854', 1000), tags: ['Community', 'Seed Quality'] },
    ],
    email: 'info-rabbai@rahamgroupcoltd.com', phone: '+211 927 027 056',
    ctaTitle: 'Partner on food security that pays.',
    ctaBody: 'Rabbai works with buyers, investors and development partners. Bring an offtake question or a land question.',
  },
  'alubol-mining': {
    letter: 'A', name: 'Alubol Mining', legal: 'Alubol Mining & Investment Co. Ltd',
    industry: 'Gold Trading · Exploration · Equipment',
    intro: 'Alubol Mining conducts responsible gold trading, mineral exploration and mining equipment supply, backed by strong compliance and traceability practices.',
    heroImage: U('photo-1610375461246-83df859d849d', 1800),
    overviewTitle: 'Resources handled responsibly.',
    overviewBody: 'Alubol operates licensed trading and exploration activities with documented chain of custody. Equipment supply rounds out the offer, keeping sites productive with the right machinery and support.',
    overviewImage: U('photo-1581094794329-c8112a89af12', 1200),
    checks: ['Licensed, traceable sourcing', 'Documented chain of custody', 'Compliant export handling', 'Equipment supply and site support'],
    caps: [
      { icon: 'gem', title: 'Responsible Gold Trading', desc: 'Licensed trading with full traceability and compliant export.' },
      { icon: 'search', title: 'Mineral Exploration', desc: 'Survey, sampling and exploration programme management.' },
      { icon: 'wrench', title: 'Equipment Supply', desc: 'Mining machinery and spares with maintenance support.' },
      { icon: 'shield-check', title: 'Compliance & Traceability', desc: 'Chain-of-custody documentation on every consignment.' },
    ],
    stats: [{ value: '5', label: 'Licensed Sites' }, { value: '100%', label: 'Traceable Sourcing' }, { value: '3', label: 'Equipment Classes' }],
    projects: [
      { title: 'Licensed Gold Trading Operations', location: 'South Sudan', period: 'Ongoing', desc: 'Licensed trading operations with documented chain of custody and compliant export handling.', image: U('photo-1610375461246-83df859d849d', 1000), tags: ['Gold Trading', 'Traceability'] },
      { title: 'Exploration & Equipment Supply Programme', location: 'Regional', period: '2024 to 2025', desc: 'Exploration programme management paired with machinery supply and site support.', image: U('photo-1581094794329-c8112a89af12', 1000), tags: ['Exploration', 'Equipment'] },
    ],
    email: 'info-alubol@rahamgroupcoltd.com', phone: '+211 927 027 056',
    ctaTitle: 'Talk to a compliant counterparty.',
    ctaBody: 'Alubol works with buyers, explorers and site operators who need documentation as much as delivery.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = COMPANIES[slug];
  if (!c) return { title: 'Company not found · RAHAM Group' };
  return { title: `${c.name} · RAHAM Group`, description: c.intro };
}

export default async function SubsidiaryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = COMPANIES[slug];
  if (!c) notFound();
  const first = c.name.split(' ')[0];

  return (
    <main>
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-primary scroll-mt-24">
        <div className="absolute inset-0" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.heroImage} alt="" className="w-full h-full object-cover opacity-35" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6 py-20 md:py-28 w-full">
          <Link href="/about#subsidiaries" className="inline-flex items-center gap-2 text-white/70 hover:text-secondary text-sm font-semibold mb-6 transition-colors">
            <i data-lucide="arrow-left" className="w-4 h-4" /> All companies
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <div className="max-w-3xl text-white">
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-5 py-2.5 rounded-full mb-6 border border-white/20">
                <span className="w-8 h-8 rounded-lg bg-secondary text-primary font-heading font-bold flex items-center justify-center">{c.letter}</span>
                <span className="text-sm font-medium tracking-wide">{c.industry}</span>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] mb-3">{c.name}</h1>
              <p className="text-sm text-white/60 mb-5">{c.legal}</p>
              <p className="text-base md:text-lg text-white/90 max-w-xl mb-8 leading-relaxed">{c.intro}</p>
              <div className="flex flex-wrap gap-4">
                <a href={`mailto:${c.email}`} className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-xl">
                  Contact {first} <i data-lucide="arrow-right" className="w-5 h-5" />
                </a>
                <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition backdrop-blur-sm">
                  <i data-lucide="send" className="w-5 h-5" /> Talk to the Group
                </Link>
              </div>
            </div>
            <div className="flex flex-wrap gap-6 sm:gap-10 lg:pb-2">
              {c.stats.map((s, i) => (
                <div key={i}>
                  <div className="font-heading text-3xl font-bold text-secondary leading-none">{s.value}</div>
                  <div className="text-xs text-white/70 uppercase tracking-wider mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white relative overflow-hidden scroll-mt-24">
        <span className="absolute top-8 right-0 font-heading font-bold text-[170px] leading-none text-primary/[0.035] select-none pointer-events-none hidden xl:block" aria-hidden="true">{first.toUpperCase()}</span>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="reveal relative pb-14 lg:pr-8">
              <div className="abt-dots absolute -top-7 -left-7 w-44 h-44 rounded-2xl" aria-hidden="true" />
              <div className="abt-frame relative">
                <div className="overflow-hidden rounded-[2rem] shadow-2xl group/abt relative z-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.overviewImage} alt={`${c.name} operations`} className="w-full h-[420px] md:h-[560px] object-cover transition-transform duration-700 group-hover/abt:scale-105" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="abt-float absolute -right-2 md:-right-6 bottom-16 md:bottom-24 z-20 bg-primary text-white p-5 md:p-6 rounded-2xl shadow-xl border border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-4xl md:text-5xl font-bold text-secondary leading-none">{c.letter}</span>
                    <span className="text-xs md:text-sm leading-tight text-white/85">Part of<br /><span className="text-secondary font-semibold">RAHAM Group</span></span>
                  </div>
                </div>
              </div>
            </div>
            <div className="reveal" style={d('.15s')}>
              <span className="inline-flex items-center gap-3 text-goldDeep font-semibold text-sm uppercase tracking-widest">
                <span className="w-8 h-px bg-secondary" /> Company overview
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-5 leading-tight">{c.overviewTitle}</h2>
              <div className="w-16 h-1 bg-secondary rounded mb-6" />
              <p className="abt-lead text-gray-600 leading-relaxed mb-6 text-base md:text-lg">{c.overviewBody}</p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {c.checks.map((k, i) => (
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

      <section className="py-20 md:py-28 bg-light relative overflow-hidden scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />What we do<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              {first} <span className="text-secondary italic">capabilities</span>
            </h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.caps.map((cap, i) => (
              <div key={i} className="svc-card reveal group/sv relative flex flex-col bg-white rounded-2xl p-7 border border-gray-100 hover:border-secondary/50 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300" style={d(`${i * 0.08}s`)}>
                <span className="absolute top-2 right-5 font-heading text-5xl font-bold text-primary/5 select-none" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-5 group-hover/sv:bg-secondary transition-colors">
                  <i data-lucide={cap.icon} className="w-6 h-6 text-secondaryDark group-hover/sv:text-primary transition-colors" />
                </span>
                <h3 className="font-heading text-xl font-bold text-primary mb-2">{cap.title}</h3>
                <p className="text-sm text-gray-600">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-primary text-white grain">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid sm:grid-cols-3 gap-10 text-center">
          {c.stats.map((s, i) => (
            <div key={i} className="reveal" style={d(`${i * 0.08}s`)}>
              <div className="font-heading text-5xl md:text-6xl font-bold text-secondary leading-none mb-3">{s.value}</div>
              <p className="text-xs uppercase tracking-widest text-white/60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white scroll-mt-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-14 reveal">
            <span className="inline-flex items-center gap-3 text-goldDeep text-sm uppercase tracking-widest font-semibold">
              <span className="w-8 h-px bg-secondary/60" />Track record<span className="w-8 h-px bg-secondary/60" />
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">Selected <span className="text-secondary italic">work</span></h2>
            <div className="w-16 h-1 bg-secondary rounded mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {c.projects.map((p, i) => (
              <article key={i} className="pj-card reveal group bg-light rounded-3xl border border-gray-100 hover:border-secondary/40 hover:shadow-2xl overflow-hidden flex flex-col" style={d(`${i * 0.1}s`)}>
                <div className="relative overflow-hidden h-64">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.title} className="pj-img w-full h-full object-cover" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent pointer-events-none" />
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
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-gray-200/80">
                    {p.tags.map((t, x) => (
                      <span key={x} className="text-[11px] bg-white border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full">{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="reveal bg-primary grain rounded-3xl p-8 md:p-10 relative overflow-hidden flex flex-col md:flex-row md:items-center gap-8 md:justify-between">
            <i data-lucide="landmark" className="absolute -bottom-8 -right-8 w-44 h-44 text-white/[0.05] rotate-12 pointer-events-none" aria-hidden="true" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/15 rounded-bl-full" aria-hidden="true" />
            <div className="relative z-10 max-w-xl">
              <span className="inline-flex items-center gap-2 text-secondary text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
                <span className="w-6 h-px bg-secondary" /> {first}
              </span>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-2">{c.ctaTitle}</h3>
              <p className="text-white/70 text-sm">{c.ctaBody}</p>
            </div>
            <div className="relative z-10 shrink-0 flex flex-col sm:flex-row gap-3">
              <a href={`mailto:${c.email}`} className="btn-shine pulse-btn inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondaryDark text-primary font-bold px-7 py-3.5 rounded-xl transition shadow-lg">
                <i data-lucide="mail" className="w-4 h-4" /> {c.email}
              </a>
              <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition">
                <i data-lucide="phone" className="w-4 h-4" /> {c.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}