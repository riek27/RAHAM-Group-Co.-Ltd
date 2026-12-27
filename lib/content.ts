import { revalidatePath } from 'next/cache';
import { getPage, savePage } from './db';

export type Stat = { value: string; label: string; suffix?: string };
export type FeatureItem = { icon: string; title: string; desc: string };
export type VM = { title: string; body: string; tags: string[] };
export type ManagingDirector = {
  name: string;
  role: string;
  company: string;
  photo: string;
  bio1: string;
  bio2: string;
  highlights: string[];
};

export type HomeContent = {
  hero: { badge: string; titleA: string; titleHighlight: string; titleB: string; subtitle: string; slides: string[]; stats: Stat[]; primaryCta: string; secondaryCta: string; glanceTitle: string; glanceSubtitle: string; glanceFootnote: string };
  about: { eyebrow: string; title: string; highlight: string; lead: string; body: string; quote: string; image: string; imageSmall: string; profileDoc: string; features: FeatureItem[]; values: FeatureItem[]; vision: VM; mission: VM };
  sectors: { eyebrow: string; title: string; highlight: string; subtitle: string; darkTitle: string; darkHighlight: string; darkDesc: string; items: { icon: string; title: string; desc: string; tags: string[]; image: string; company: string; href: string }[] };
  subsidiaries: { eyebrow: string; title: string; highlight: string; subtitle: string; items: { letter: string; icon: string; name: string; legal: string; tagline: string; desc: string; tags: string[]; href: string; email: string }[] };
  leadership: { eyebrow: string; title: string; highlight: string; lead: string; body: string; quote: string; checks: string[]; cards: { icon: string; title: string; desc: string; tag: string }[]; managingDirector: ManagingDirector };
  services: { eyebrow: string; title: string; highlight: string; subtitle: string; items: { icon: string; title: string; desc: string; points: string[] }[] };
  approach: { eyebrow: string; title: string; highlight: string; subtitle: string; steps: { icon: string; title: string; desc: string; note: string }[] };
  projects: { eyebrow: string; title: string; highlight: string; subtitle: string; items: { anchor: string; icon: string; category: string; title: string; location: string; company: string; period: string; desc: string; image: string; doc: string; stats: Stat[]; tags: string[]; featured: boolean }[] };
  why: { eyebrow: string; title: string; highlight: string; titleB: string; subtitle: string; items: FeatureItem[] };
  news: { eyebrow: string; title: string; highlight: string; items: { image: string; category: string; date: string; title: string; excerpt: string; href: string }[] };
  contact: { eyebrow: string; title: string; highlight: string; subtitle: string; offices: { name: string; flag: string; kind: string; address: string; phone: string; phone2: string; email: string; hours: string; maps: string; head: boolean }[]; email: string; hours1: string; hours2: string; mapQuery: string; socials: { linkedin: string; facebook: string; x: string; youtube: string } };
  finalCta: { eyebrow: string; titleA: string; highlight: string; titleB: string; subtitle: string; image: string };
};

const U = (id: string, w: number, q = 80) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const DEFAULT_HOME: HomeContent = {
  hero: { badge: 'Diversified African Holding Group', titleA: 'Building ', titleHighlight: 'Tomorrow,', titleB: 'Together.', subtitle: 'A diversified African holding group operating across South Sudan and East Africa in engineering, humanitarian supply, trade, agriculture and mining.', slides: [U('photo-1504307651254-35680f356dfd', 1920, 75), U('photo-1578575437130-527eed3abbec', 1600, 70), U('photo-1625246333195-78d9c38ad449', 1600, 70), U('photo-1593113598332-cd288d649433', 1600, 70), U('photo-1610375461246-83df859d849d', 1600, 70), U('photo-1486406146926-c627a92ad1ab', 1600, 70)], stats: [{ value: '5', label: 'Subsidiaries' }, { value: '5', label: 'Core Sectors' }, { value: '3', label: 'Regional Offices' }, { value: '100', label: 'African-Owned', suffix: '%' }], primaryCta: 'Contact Us Today', secondaryCta: 'Explore Our Subsidiaries', glanceTitle: 'The Group at a Glance', glanceSubtitle: 'Five companies. One shared vision.', glanceFootnote: 'Headquartered in Juba · Offices in Kigali & Nairobi' },
  about: { eyebrow: 'Who We Are', title: 'A Diversified African ', highlight: 'Holding Company', lead: 'RAHAM Group Co. Ltd is a diversified African holding company with a portfolio of subsidiaries operating across engineering, humanitarian supply, import/export, agriculture, and mining.', body: 'From our headquarters in Juba, with regional offices in Kigali and Nairobi, we combine deep local knowledge with international standards of governance, quality and safety to deliver sustainable growth for our clients and the communities we serve.', quote: 'We lead with integrity, deliver with excellence, and grow with our communities.', image: U('photo-1521737604893-d14cc237f11d', 1200), imageSmall: U('photo-1454165804606-c3d57bc86b40', 600), profileDoc: '', features: [{ icon: 'shield-check', title: 'Strong Governance', desc: 'Transparent and compliant operations' }, { icon: 'layers', title: 'Multi-Sector Reach', desc: 'Five specialized companies' }, { icon: 'truck', title: 'Trusted Supply Chain', desc: 'Reliable regional logistics' }, { icon: 'heart-handshake', title: 'Community First', desc: 'Growth that gives back' }], values: [{ icon: 'shield-check', title: 'Integrity', desc: 'Honest, transparent dealings in every transaction.' }, { icon: 'award', title: 'Excellence', desc: 'International standards across everything we plan, build and deliver.' }, { icon: 'users', title: 'Community', desc: 'Growth that supports the people and places around us.' }, { icon: 'leaf', title: 'Sustainability', desc: 'Building for the long term, not just the next quarter.' }], vision: { title: 'Our Vision', body: 'To build a diversified and sustainable African enterprise that empowers communities and drives economic growth.', tags: ['Empowerment', 'Growth', 'Legacy'] }, mission: { title: 'Our Mission', body: 'To deliver excellence through innovation, integrity, and strategic partnerships across all our sectors.', tags: ['Innovation', 'Integrity', 'Partnership'] } },
  sectors: { eyebrow: 'Our Sectors', title: 'Five Operating ', highlight: 'Sectors', subtitle: 'Each sector is led by a dedicated subsidiary with local expertise and regional reach.', darkTitle: 'One Group.', darkHighlight: 'One Standard.', darkDesc: 'Five specialized companies, each held to the same standard of quality, safety and delivery.', items: [{ icon: 'hard-hat', title: 'Engineering & Construction', desc: 'Infrastructure development, civil works and oil & gas support services, delivered to international safety and quality standards.', tags: ['Infrastructure', 'Civil Works', 'Oil & Gas'], image: U('photo-1541888946425-d81bb19240f5', 800), company: 'Ayiikos Engineering', href: '/subsidiaries/ayiikos-engineering' }, { icon: 'heart-handshake', title: 'Humanitarian Supply', desc: 'Compliant procurement, relief sourcing and last-mile logistics for NGOs and UN agencies operating across the region.', tags: ['Procurement', 'Relief Supply', 'Logistics'], image: U('photo-1593113598332-cd288d649433', 800), company: 'Hiba General Trading', href: '/subsidiaries/hiba-general-trading' }, { icon: 'ship', title: 'Import & Export', desc: 'International trade, cross-border logistics and investment facilitation connecting East African markets to the world.', tags: ['Import / Export', 'Cross-Border', 'Investment'], image: U('photo-1578575437130-527eed3abbec', 800), company: 'Mocha Enterprises', href: '/subsidiaries/mocha-enterprises' }, { icon: 'wheat', title: 'Agriculture & Livestock', desc: 'Crop farming, livestock and agro-processing that strengthen food security and add local value to regional abundance.', tags: ['Crop Farming', 'Livestock', 'Agro-processing'], image: U('photo-1625246333195-78d9c38ad449', 800), company: 'Rabbai Agro', href: '/subsidiaries/rabbai-agro' }, { icon: 'gem', title: 'Mining & Natural Resources', desc: 'Responsible gold trading, mineral exploration and mining equipment supply, backed by strong compliance practices.', tags: ['Gold Trading', 'Exploration', 'Equipment'], image: U('photo-1610375461246-83df859d849d', 800), company: 'Alubol Mining', href: '/subsidiaries/alubol-mining' }] },
  subsidiaries: { eyebrow: 'Our Subsidiaries', title: 'The Companies Behind ', highlight: 'the Group', subtitle: "Visit any company's page to explore its capabilities, team and projects in detail.", items: [{ letter: 'A', icon: 'hard-hat', name: 'Ayiikos Engineering', legal: 'Ayiikos Engineering Co. Ltd', tagline: 'Construction · Oil & Gas Support', desc: 'Engineering, construction and oil & gas support services, built on safety, precision and on-time delivery.', tags: ['Civil Works', 'Oil & Gas', 'Plant Hire'], href: '/subsidiaries/ayiikos-engineering', email: 'info-ayiikos@rahamgroupcoltd.com' }, { letter: 'H', icon: 'package', name: 'Hiba General Trading', legal: 'Hiba General Trading Co. Ltd', tagline: 'Humanitarian Supply · Logistics', desc: 'Humanitarian supply, procurement and logistics, trusted by NGOs and UN agencies across the region.', tags: ['Procurement', 'Relief Supply', 'Logistics'], href: '/subsidiaries/hiba-general-trading', email: 'info-hiba@rahamgroupcoltd.com' }, { letter: 'M', icon: 'ship', name: 'Mocha Enterprises', legal: 'Mocha Enterprises Co. Ltd', tagline: 'Import / Export · Investment', desc: 'Import/export services and investment opportunities, connecting East Africa to global markets.', tags: ['Import / Export', 'Trade', 'Investment'], href: '/subsidiaries/mocha-enterprises', email: 'info-mocha@rahamgroupcoltd.com' }, { letter: 'R', icon: 'wheat', name: 'Rabbai Agro', legal: 'Rabbai Agro Co. Ltd', tagline: 'Agriculture · Livestock · Agro-processing', desc: 'Agriculture, livestock and agro-processing, investing in food security and rural livelihoods.', tags: ['Crop Farming', 'Livestock', 'Agro-processing'], href: '/subsidiaries/rabbai-agro', email: 'info-rabbai@rahamgroupcoltd.com' }, { letter: 'A', icon: 'gem', name: 'Alubol Mining', legal: 'Alubol Mining & Investment Co. Ltd', tagline: 'Gold Trading · Exploration · Equipment', desc: 'Gold trading, mineral exploration and equipment supply, committed to responsible resource development.', tags: ['Gold Trading', 'Exploration', 'Equipment'], href: '/subsidiaries/alubol-mining', email: 'info-alubol@rahamgroupcoltd.com' }] },
  leadership: {
    eyebrow: 'Leadership & Governance',
    title: 'Guided by ',
    highlight: 'Integrity',
    lead: 'RAHAM Group is built on transparent operations and compliance with international standards. Our governance structure ensures accountability at every level, from the Board to each subsidiary\u2019s management team.',
    body: 'Clear reporting lines, management accountability and a consistent approach to ethics guide every decision we make.',
    quote: 'We lead with integrity, deliver with excellence, and grow with our communities.',
    checks: [
      'Transparent stakeholder reporting',
      'International compliance standards',
      'Zero-harm safety culture',
      'Ethical sourcing and anti-corruption',
    ],
    cards: [
      {
        icon: 'landmark',
        title: 'Board of Directors',
        desc: 'Sets group strategy, safeguards governance standards and oversees long-term sustainable growth across all subsidiaries.',
        tag: 'Group Oversight',
      },
      {
        icon: 'briefcase',
        title: 'Executive Management',
        desc: 'Drives group-wide operations, partnerships and performance, translating strategy into results across all five sectors.',
        tag: 'Group Operations',
      },
      {
        icon: 'users',
        title: 'Subsidiary Leadership',
        desc: 'Managing directors lead each company with deep sector expertise, local knowledge and full operational accountability.',
        tag: 'Company Delivery',
      },
      {
        icon: 'shield-check',
        title: 'Compliance & Advisory',
        desc: 'Ensures health, safety, environmental and regulatory practices are upheld group-wide, on every project.',
        tag: 'Assurance',
      },
    ],
    managingDirector: {
      name: 'Babangida Haider Juma',
      role: 'Managing Director, Ayiikos Engineering',
      company: 'Ayiikos Engineering',
      photo:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80',
      bio1:
        'Babangida Haider Juma leads Ayiikos Engineering Co. Ltd, directing civil, commercial and infrastructure delivery across South Sudan. He brings hands-on engineering management experience spanning design-and-build projects, heavy civil works and oil & gas support operations.',
      bio2:
        'His leadership focus is disciplined project execution — transparent scoping, strict HSE and quality compliance, local workforce development and verified handover documentation on every site.',
      highlights: [
        'Design & Build Delivery',
        'HSE & Quality Compliance',
        'Heavy Civil & Infrastructure',
        'Local Workforce Development',
      ],
    },
  },
  services: { eyebrow: 'Group Services', title: 'Group ', highlight: 'Capabilities', subtitle: 'Cross-group services delivered through our specialized subsidiaries.', items: [{ icon: 'hard-hat', title: 'Engineering & Project Delivery', desc: 'From feasibility to handover, planned, built and delivered.', points: ['Civil and infrastructure works', 'Oil and gas support services', 'Site supervision and quality assurance'] }, { icon: 'package', title: 'Procurement & Humanitarian Supply', desc: 'Compliant sourcing for institutional and relief buyers.', points: ['NGO and UN compliant sourcing', 'Relief items and supply kits', 'Framework agreements'] }, { icon: 'truck', title: 'Logistics & Warehousing', desc: 'Reliable movement and storage across the region.', points: ['Regional freight and transport', 'Secure warehousing', 'Last-mile distribution'] }, { icon: 'ship', title: 'Trade & Investment Facilitation', desc: 'Connecting markets and enabling investment.', points: ['Import and export management', 'Market entry support', 'Partner matchmaking'] }, { icon: 'wrench', title: 'Equipment Supply & Leasing', desc: 'The right machinery, when and where you need it.', points: ['Construction plant hire', 'Mining equipment supply', 'Maintenance and site support'] }, { icon: 'clipboard-check', title: 'Compliance & Documentation', desc: 'International standards, without the administrative overhead.', points: ['Trade documentation', 'Quality assurance', 'Regulatory compliance'] }] },
  approach: { eyebrow: 'How We Work', title: 'Our ', highlight: 'Delivery Process', subtitle: 'A clear, transparent path so you always know what happens next.', steps: [{ icon: 'ear', title: 'Listen & Assess', desc: 'We understand your needs, assess feasibility and match the right subsidiary to your project.', note: 'Feasibility and scope map' }, { icon: 'pencil-ruler', title: 'Structure & Plan', desc: 'A dedicated team, clear timelines, compliant documentation and transparent pricing.', note: 'Clear proposal and timeline' }, { icon: 'hammer', title: 'Execute & Deliver', desc: 'International HSE standards, regular progress reporting and disciplined delivery.', note: 'Progress reports and QA' }, { icon: 'trending-up', title: 'Sustain & Grow', desc: 'Long-term support, measurable community impact and partnerships that last.', note: 'Ongoing support and impact' }] },
  projects: { eyebrow: 'Featured Projects', title: 'Selected ', highlight: 'Projects', subtitle: 'Three flagship projects that represent the scale, discipline and impact of the RAHAM Group across our core sectors.', items: [{ anchor: 'juba-nimule', icon: 'hard-hat', category: 'Road & Infrastructure', title: 'Juba to Nimule Highway Rehabilitation', location: 'Juba to Nimule, South Sudan', company: 'Ayiikos Engineering', period: '2023 to 2025', desc: 'Complete rehabilitation of 192 km of critical national trade corridor, including earthworks, pavement, drainage, bridges and road safety infrastructure. A strategic route linking South Sudan to the Port of Mombasa.', image: U('photo-1541888946425-d81bb19240f5', 1400), doc: '', stats: [{ value: '192', label: 'KM Built' }, { value: '2.4M', label: 'Man-Hours' }, { value: '0', label: 'LTI Recorded' }], tags: ['Earthworks', 'Asphalt Paving', 'Bridge Works', 'Drainage'], featured: true }, { anchor: 'upper-nile', icon: 'flame', category: 'Oil & Gas Support', title: 'Upper Nile Oilfield Support Services', location: 'Upper Nile, South Sudan', company: 'Ayiikos Engineering', period: 'Ongoing since 2022', desc: 'Integrated oil and gas support services for international operators, including site preparation, base camp construction, heavy equipment mobilization, transport logistics and HSE-compliant site operations.', image: U('photo-1582486225653-d0ed59b00db9', 1000), doc: '', stats: [{ value: '14', label: 'Wellsites' }, { value: '85+', label: 'Vehicles' }, { value: '365', label: 'Days LTI-Free' }], tags: ['Site Prep', 'Base Camps', 'Plant Hire', 'HSE'], featured: false }, { anchor: 'renk-farm', icon: 'wheat', category: 'Agriculture', title: 'Renk Commercial Grain Farm', location: 'Renk, Upper Nile, South Sudan', company: 'Rabbai Agro', period: 'Operational since 2024', desc: 'Mechanized grain and cash-crop farm designed to strengthen regional food security, fully irrigated with GPS-guided operations and an on-site agro-processing unit that adds local value to harvest.', image: U('photo-1625246333195-78d9c38ad449', 1000), doc: '', stats: [{ value: '2,500', label: 'Hectares' }, { value: '4', label: 'Crop Types' }, { value: '180+', label: 'Local Jobs' }], tags: ['Mechanized Farming', 'Irrigation', 'Agro-Processing'], featured: false }] },
  why: { eyebrow: 'Why RAHAM Group', title: 'The ', highlight: 'RAHAM', titleB: ' Standard', subtitle: 'Nine commitments that define how we work across every project, sector and country.', items: [{ icon: 'shield-check', title: 'Strong Governance', desc: 'Transparent operations and compliance with international standards.' }, { icon: 'layers', title: 'Multi-Sector Capabilities', desc: 'A diverse portfolio addressing multiple industry needs.' }, { icon: 'badge-check', title: 'Quality & Compliance', desc: 'Commitment to excellence in all our operations.' }, { icon: 'truck', title: 'Trusted Supply Chain', desc: 'Reliable logistics and procurement capabilities.' }, { icon: 'globe', title: 'Regional Presence', desc: 'Strong presence across South Sudan and East Africa.' }, { icon: 'award', title: 'Years of Experience', desc: 'A proven track record delivering projects across industries.' }, { icon: 'lightbulb', title: 'Sector Expertise', desc: 'Deep knowledge in engineering, trading, agriculture and mining.' }, { icon: 'hard-hat', title: 'Safety Standards', desc: 'International health, safety and environmental practices.' }, { icon: 'heart-handshake', title: 'Client Value', desc: 'Long-term partnerships built on trust, reliability and results.' }] },
  news: { eyebrow: 'News & Insights', title: 'Latest ', highlight: 'Updates', items: [{ image: U('photo-1486406146926-c627a92ad1ab', 800), category: 'Group Expansion', date: 'March 2025', title: 'RAHAM Group Strengthens Regional Presence with Nairobi & Kigali Coordination Offices', excerpt: 'Our expanded regional footprint enables faster cross-border logistics, procurement and investment facilitation across East Africa.', href: '#contact' }, { image: U('photo-1504307651254-35680f356dfd', 800), category: 'Engineering', date: 'February 2025', title: 'Ayiikos Engineering Advances Phase Two of the Juba–Nimule Corridor', excerpt: 'Major drainage and pavement milestones achieved with over 800,000 man-hours and zero lost-time incidents.', href: '#contact' }, { image: U('photo-1625246333195-78d9c38ad449', 800), category: 'Agriculture', date: 'January 2025', title: 'Rabbai Agro Launches Community Farming & Agro-Processing Initiative in Central Equatoria', excerpt: 'Supporting local smallholder farmers with mechanization, seed quality and market access.', href: '#contact' }] },
  contact: { eyebrow: 'Contact Us', title: 'Get in ', highlight: 'Touch', subtitle: 'Three offices, one team. Call, email or visit us anywhere in the region.', offices: [{ name: 'Juba', flag: '🇸🇸', kind: 'Head Office', address: 'City Mall, Juba, South Sudan', phone: '+211 927 027 056', phone2: '+211 988 111 520', email: 'info@rahamgroupcoltd.com', hours: '', maps: 'https://www.google.com/maps/search/?api=1&query=City%20Mall%2C%20Juba%2C%20South%20Sudan', head: true }, { name: 'Kigali', flag: '🇷🇼', kind: 'Regional Office', address: 'Rwanda · East Africa', phone: '+250 791 514 671', phone2: '', email: '', hours: 'Mon to Fri: 8:00 to 17:00', maps: 'https://www.google.com/maps/search/?api=1&query=Kigali%2C%20Rwanda', head: false }, { name: 'Nairobi', flag: '🇰🇪', kind: 'Regional Office', address: 'Kenya · East Africa', phone: '+254 726 127 29', phone2: '', email: '', hours: 'Mon to Fri: 8:00 to 17:00', maps: 'https://www.google.com/maps/search/?api=1&query=Nairobi%2C%20Kenya', head: false }], email: 'info@rahamgroupcoltd.com', hours1: 'Mon to Fri: 8:00 to 17:00', hours2: 'Sat: 9:00 to 13:00', mapQuery: 'City Mall, Juba, South Sudan', socials: { linkedin: '#', facebook: '#', x: '#', youtube: '#' } },
  finalCta: { eyebrow: 'Partner With RAHAM Group', titleA: 'Building ', highlight: 'Tomorrow,', titleB: ' Together.', subtitle: 'Whether you need engineering delivery, humanitarian supply, cross-border trade, agriculture, or mining support — our group is ready to deliver.', image: U('photo-1486406146926-c627a92ad1ab', 1600) },
};

function mergeDeep(base: unknown, patch: unknown): unknown {
  if (Array.isArray(base)) return Array.isArray(patch) ? patch : base;
  if (base && typeof base === 'object') {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    if (patch && typeof patch === 'object' && !Array.isArray(patch)) {
      for (const k of Object.keys(out)) {
        if (k in (patch as Record<string, unknown>)) {
          out[k] = mergeDeep(out[k], (patch as Record<string, unknown>)[k]);
        }
      }
    }
    return out;
  }
  return typeof patch === typeof base ? patch : base;
}

export async function getHomeContent(): Promise<HomeContent> {
  try {
    const saved = await getPage('home');
    if (saved && typeof saved === 'object') {
      return mergeDeep(DEFAULT_HOME, saved) as HomeContent;
    }
    return DEFAULT_HOME;
  } catch {
    return DEFAULT_HOME;
  }
}

export async function saveHomeContent(input: unknown): Promise<HomeContent> {
  const merged = mergeDeep(DEFAULT_HOME, input) as HomeContent;
  await savePage('home', merged);
  try { revalidatePath('/'); } catch { /* best-effort */ }
  return merged;
}