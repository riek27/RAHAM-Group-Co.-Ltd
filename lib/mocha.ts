// lib/mocha.ts
import { mkdir, readFile, writeFile, rename } from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';

export type Stat = { value: string; label: string; suffix?: string };
export type Card = { icon: string; title: string; desc: string; points: string[] };
export type ProductCategory = { icon: string; title: string; desc: string; examples: string[]; image: string };
export type ProcessStep = { num: string; title: string; desc: string; points: string[] };
export type InvestmentOpportunity = { icon: string; title: string; desc: string; tags: string[]; image: string };
export type TradeLane = { name: string; route: string; desc: string; flag1: string; flag2: string };

export type MochaContent = {
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    intro: string;
    image: string;
    stats: Stat[];
    ctaPrimary: string;
    ctaSecondary: string;
  };
  about: {
    label: string;
    title: string;
    titleHighlight: string;
    body1: string;
    body2: string;
    body3: string;
    image: string;
    checks: string[];
  };
  products: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: ProductCategory[];
  };
  process: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: ProcessStep[];
  };
  tradeLanes: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    image: string;
    lanes: TradeLane[];
    stats: Stat[];
  };
  investment: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    body: string;
    image: string;
    items: InvestmentOpportunity[];
    cta: string;
  };
  cta: {
    title: string;
    titleHighlight: string;
    body: string;
    ctaLabel: string;
    image: string;
  };
  contact: {
    email: string;
    phone: string;
  };
};

const U = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const DEFAULT_MOCHA: MochaContent = {
  hero: {
    badge: 'Mocha Enterprises Co. Ltd',
    title: 'International trade & ',
    titleHighlight: 'investment facilitation',
    subtitle: 'connecting South Sudan to global markets',
    intro:
      'Mocha Enterprises specialises in import/export services and investment facilitation, serving as the commercial bridge between South Sudan and international markets. We turn complex cross-border transactions into reliable, documented, on-time deliveries.',
    image: U('photo-1578575437130-527eed3abbec', 2000),
    stats: [
      { value: '25+', label: 'Active Trade Lanes' },
      { value: '3', label: 'Countries of Operation' },
      { value: '12k', label: 'Tonnes Moved Annually' },
      { value: '15+', label: 'Years in Trade' },
    ],
    ctaPrimary: 'Discuss a shipment',
    ctaSecondary: 'Explore investment',
  },
  about: {
    label: 'About Mocha Enterprises',
    title: 'A bridge between markets ',
    titleHighlight: 'that others find hard to reach.',
    body1:
      'Mocha Enterprises Co. Ltd specialises in import/export services and investment facilitation, serving as a bridge between South Sudan and international markets. We leverage an extensive network of suppliers, freight forwarders and clearing agents to create trade opportunities that drive economic growth and development.',
    body2:
      'Our expertise spans multiple product categories, and we have established reliable supply chains for both essential commodities and specialised products. We understand the unique challenges of trading in South Sudan — customs procedures, logistics bottlenecks, documentation requirements — and have built the systems to navigate them cleanly.',
    body3:
      'Beyond traditional trading, we actively identify and develop investment opportunities that align with South Sudan\u2019s economic development priorities, connecting international investors with credible local ventures.',
    image: U('photo-1486406146926-c627a92ad1ab', 1400),
    checks: [
      'End-to-end import/export handling',
      'Customs clearance and duty exemption processing',
      'Regional logistics network across East Africa',
      'Investment matchmaking and due-diligence support',
      'Trade documentation to international standards',
      'Multi-modal routing: road, river, air and sea',
    ],
  },
  products: {
    label: 'Product Categories',
    title: 'Diverse range for ',
    titleHighlight: 'import and export',
    subtitle: 'Four trading lines covering the goods South Sudan\u2019s economy depends on.',
    items: [
      {
        icon: 'shopping-bag',
        title: 'Consumer Goods',
        desc: 'Import of household items, electronics, clothing and other consumer products to meet local market demand.',
        examples: ['Household goods', 'Electronics & appliances', 'Clothing & textiles', 'Food and beverages'],
        image: U('photo-1441986300917-64674bd600d8', 800),
      },
      {
        icon: 'factory',
        title: 'Industrial Supplies',
        desc: 'Machinery, equipment, raw materials and industrial inputs to support local manufacturing and construction.',
        examples: ['Construction materials', 'Industrial machinery', 'Raw materials & inputs', 'Safety equipment'],
        image: U('photo-1581094794329-c8112a89af12', 800),
      },
      {
        icon: 'truck',
        title: 'Automotive & Parts',
        desc: 'Vehicles, spare parts and automotive equipment for personal and commercial use across the region.',
        examples: ['Commercial vehicles', 'Passenger vehicles', 'Spare parts & tyres', 'Heavy equipment'],
        image: U('photo-1558618666-fcd25c85cd64', 800),
      },
      {
        icon: 'wheat',
        title: 'Agricultural Products',
        desc: 'Export of local agricultural commodities and import of agricultural inputs and equipment.',
        examples: ['Grain & cash crops', 'Fertiliser & seed', 'Agro-processing inputs', 'Farm machinery'],
        image: U('photo-1625246333195-78d9c38ad449', 800),
      },
    ],
  },
  process: {
    label: 'Import / Export Process',
    title: 'Four steps, ',
    titleHighlight: 'one counterparty.',
    subtitle: 'The discipline behind every shipment we handle — you deal with Mocha, we handle the rest.',
    items: [
      {
        num: '01',
        title: 'Market Research & Sourcing',
        desc: 'Comprehensive market analysis and identification of reliable suppliers or buyers based on product requirements and market conditions.',
        points: ['Supplier shortlisting', 'Price benchmarking', 'Sample coordination', 'Reference checks'],
      },
      {
        num: '02',
        title: 'Documentation & Compliance',
        desc: 'Expert handling of all trade documentation, customs declarations and compliance with import/export regulations.',
        points: ['Import/export permits', 'Customs declarations', 'Certificates of origin', 'Duty exemption processing'],
      },
      {
        num: '03',
        title: 'Logistics Coordination',
        desc: 'End-to-end logistics management including shipping, insurance and inland transportation arrangements.',
        points: ['Multi-modal routing', 'Cargo insurance', 'Container tracking', 'Inland transport booking'],
      },
      {
        num: '04',
        title: 'Quality Assurance',
        desc: 'Quality control inspections and verification to ensure products meet specified standards and requirements.',
        points: ['Pre-shipment inspection', 'Quantity verification', 'Specification checks', 'Delivery confirmation'],
      },
    ],
  },
  tradeLanes: {
    label: 'Regional Trade Network',
    title: 'The corridors we ',
    titleHighlight: 'move goods through.',
    subtitle: 'Established routes with pre-qualified partners at every handover point.',
    image: U('photo-1494412574643-ff11b0a5c1c3', 1400),
    lanes: [
      { name: 'Northern Corridor', route: 'Mombasa \u2192 Kampala \u2192 Juba', desc: 'Primary sea-freight gateway for container imports into South Sudan, via road through Kenya and Uganda.', flag1: '🇰🇪', flag2: '🇸🇸' },
      { name: 'Central Corridor', route: 'Dar es Salaam \u2192 Kigali \u2192 Juba', desc: 'Alternative routing through Tanzania and Rwanda, often faster for project cargo and time-sensitive shipments.', flag1: '🇹🇿', flag2: '🇸🇸' },
      { name: 'Nile River Route', route: 'Kosti \u2192 Renk \u2192 Juba', desc: 'River transport on the White Nile for bulk commodities and heavy equipment where road access is constrained.', flag1: '🇸🇩', flag2: '🇸🇸' },
      { name: 'Air Freight', route: 'Dubai \u2192 Nairobi \u2192 Juba', desc: 'Air cargo for high-value, time-critical or medical shipments with door-to-door handling.', flag1: '🇦🇪', flag2: '🇸🇸' },
    ],
    stats: [
      { value: '4', label: 'Active Corridors' },
      { value: '48h', label: 'Average Clearance' },
      { value: '99', label: 'On-Time Delivery', suffix: '%' },
    ],
  },
  investment: {
    label: 'Investment Opportunities',
    title: 'Where capital meets ',
    titleHighlight: 'credible local execution.',
    subtitle: 'Mocha identifies and structures investment opportunities across South Sudan\u2019s priority sectors, pairing international capital with vetted local operators.',
    body:
      'South Sudan\u2019s economy is opening to serious long-term investors in agriculture, manufacturing, infrastructure and services. Mocha acts as the local eyes, ears and operating partner — handling sourcing, due diligence, registration and ongoing coordination so the investor can focus on capital and governance.',
    image: U('photo-1551836022-d5d88e9218df', 1400),
    items: [
      {
        icon: 'wheat',
        title: 'Agribusiness',
        desc: 'Commercial farming, agro-processing and agricultural value-chain development. Fertile land, growing demand, and government incentives make this the sector with the most near-term upside.',
        tags: ['Mechanised farming', 'Agro-processing', 'Value chains'],
        image: U('photo-1625246333195-78d9c38ad449', 1000),
      },
      {
        icon: 'factory',
        title: 'Manufacturing',
        desc: 'Light manufacturing, assembly operations and import-substitution industries. Most consumer goods are currently imported \u2014 local production captures margin and creates jobs.',
        tags: ['Assembly', 'Import substitution', 'Local jobs'],
        image: U('photo-1581094794329-c8112a89af12', 1000),
      },
      {
        icon: 'landmark',
        title: 'Infrastructure',
        desc: 'Public-private partnerships and private investments in roads, utilities, logistics hubs and public buildings.',
        tags: ['PPP', 'Logistics hubs', 'Utilities'],
        image: U('photo-1541888946425-d81bb19240f5', 1000),
      },
      {
        icon: 'hotel',
        title: 'Services Sector',
        desc: 'Hospitality, education, healthcare and financial services. A growing middle class and expanding institutional presence are creating sustained demand.',
        tags: ['Hospitality', 'Education', 'Healthcare'],
        image: U('photo-1497366216548-37526070297c', 1000),
      },
    ],
    cta: 'Discuss an investment mandate',
  },
  cta: {
    title: 'Open a trade lane ',
    titleHighlight: 'with confidence.',
    body: 'Tell Mocha what you buy or sell, and where. You will get a routing, a cost view and a documentation plan within one working day.',
    ctaLabel: 'Start a trade conversation',
    image: U('photo-1578575437130-527eed3abbec', 2000),
  },
  contact: {
    email: 'info-mocha@rahamgroupcoltd.com',
    phone: '+211 927 027 056',
  },
};

const DATA_DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DATA_DIR, 'mocha.json');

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

export async function getMochaContent(): Promise<MochaContent> {
  try {
    const raw = await readFile(FILE, 'utf8');
    return mergeDeep(DEFAULT_MOCHA, JSON.parse(raw)) as MochaContent;
  } catch {
    return DEFAULT_MOCHA;
  }
}

export async function saveMochaContent(input: unknown): Promise<MochaContent> {
  const merged = mergeDeep(DEFAULT_MOCHA, input) as MochaContent;
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await writeFile(tmp, JSON.stringify(merged, null, 2), 'utf8');
  await rename(tmp, FILE);
  revalidatePath('/subsidiaries/mocha-enterprises');
  return merged;
}