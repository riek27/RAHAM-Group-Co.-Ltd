// lib/alubol.ts
import { mkdir, readFile, writeFile, rename } from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';

export type Stat = { value: string; label: string; suffix?: string };
export type DivisionItem = { icon: string; title: string; desc: string };
export type Division = { icon: string; title: string; desc: string; image: string; items: DivisionItem[] };
export type CustodyStep = { num: string; title: string; tag: string; desc: string; icon: string };
export type PartnerFeature = { icon: string; title: string; desc: string };
export type PartnerItem = { icon: string; text: string };

export type AlubolContent = {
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
  operations: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
  };
  trading: Division;
  ethics: Division;
  equipment: Division;
  custody: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    image: string;
    steps: CustodyStep[];
    stats: Stat[];
  };
  investment: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    body: string;
    image: string;
    features: PartnerFeature[];
    items: PartnerItem[];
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
    phone2: string;
    headOffice: string;
    fieldOps: string;
  };
};

const U = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const DEFAULT_ALUBOL: AlubolContent = {
  hero: {
    badge: 'Alubol Mining & Investment Co. Ltd',
    title: 'Ethical mining & ',
    titleHighlight: 'sustainable resource development',
    subtitle: 'in South Sudan',
    intro:
      'Alubol Mining & Investment Co. Ltd specialises in gold trading, mineral exploration and mining equipment supply \u2014 connecting artisanal miners with international markets through fair prices, transparent transactions and the highest ethical standards.',
    image: U('photo-1610375461246-83df859d849d', 2000),
    stats: [
      { value: '350+', label: 'Partner Miners' },
      { value: '100', label: 'Traceable Gold', suffix: '%' },
      { value: '12+', label: 'Equipment Lines' },
      { value: '3', label: 'Mining Regions' },
    ],
    ctaPrimary: 'Discuss a gold transaction',
    ctaSecondary: 'Explore partnerships',
  },
  about: {
    label: 'About Alubol Mining',
    title: 'Developing South Sudan\u2019s ',
    titleHighlight: 'mining sector responsibly.',
    body1:
      'Alubol Mining & Investment Co. Ltd specializes in gold trading, mineral exploration, and mining equipment supply in South Sudan. We operate with the highest ethical standards, promoting responsible resource extraction that benefits local communities and contributes to national economic development.',
    body2:
      'Our gold trading operations connect artisanal and small-scale miners with international markets, ensuring fair prices and transparent transactions. We provide technical support and equipment to improve mining efficiency and safety while minimizing environmental impact.',
    body3:
      'Through strategic partnerships and investments, we are developing South Sudan\u2019s mining sector as a sustainable source of revenue and employment, aligned with the country\u2019s development priorities and international best practices.',
    image: U('photo-1578328819058-b69f3a3b0f6b', 1400),
    checks: [
      'Fair prices for artisanal and small-scale miners',
      'Transparent, fully documented transactions',
      'Conflict-free, responsible sourcing',
      'Equipment supply and technical support',
      'Equitable community benefit sharing',
      'National and international compliance standards',
    ],
  },
  operations: {
    label: 'Alubol Mining Operations',
    title: 'Three operations, ',
    titleHighlight: 'one ethical standard.',
    subtitle: 'Gold trading, responsible mining standards and equipment supply \u2014 working as one integrated service.',
  },
  trading: {
    icon: 'gem',
    title: 'Gold Trading Services',
    desc: 'Transparent and ethical gold trading operations.',
    image: U('photo-1610375461246-83df859d849d', 1200),
    items: [
      {
        icon: 'coins',
        title: 'Gold Purchasing',
        desc: 'Fair and transparent purchasing of gold from artisanal and small-scale miners at competitive market prices.',
      },
      {
        icon: 'scale',
        title: 'Assaying & Valuation',
        desc: 'Professional assaying services to determine gold purity and accurate valuation for fair transactions.',
      },
      {
        icon: 'globe',
        title: 'International Marketing',
        desc: 'Marketing and sale of South Sudanese gold to international markets through established trading networks.',
      },
      {
        icon: 'file-check',
        title: 'Documentation & Compliance',
        desc: 'Complete documentation and compliance with national regulations and international standards for gold trading.',
      },
    ],
  },
  ethics: {
    icon: 'heart-handshake',
    title: 'Ethical Mining Standards',
    desc: 'Responsible practices that protect people, communities and the environment.',
    image: U('photo-1470071459604-3b5ec3a7fe05', 1200),
    items: [
      {
        icon: 'shield-check',
        title: 'Responsible Sourcing',
        desc: 'Implementation of responsible sourcing practices that trace gold to legitimate mining operations and avoid conflict minerals.',
      },
      {
        icon: 'users',
        title: 'Community Engagement',
        desc: 'Active engagement with mining communities to understand their needs and ensure mining benefits are shared equitably.',
      },
      {
        icon: 'leaf',
        title: 'Environmental Protection',
        desc: 'Adherence to environmental standards that minimize the ecological impact of mining activities.',
      },
      {
        icon: 'hard-hat',
        title: 'Safety Standards',
        desc: 'Promotion of safety standards and practices to protect miners and prevent accidents in mining operations.',
      },
    ],
  },
  equipment: {
    icon: 'hammer',
    title: 'Mining Equipment Supply',
    desc: 'Machinery, processing plants and safety gear \u2014 backed by hands-on technical support.',
    image: U('photo-1504307651254-35680f356dfd', 1200),
    items: [
      {
        icon: 'truck',
        title: 'Mining Machinery',
        desc: 'Supply of excavators, bulldozers, and other heavy equipment for mining operations of various scales.',
      },
      {
        icon: 'cog',
        title: 'Processing Equipment',
        desc: 'Gold processing plants, crushers, mills, and other equipment for efficient mineral extraction.',
      },
      {
        icon: 'shield',
        title: 'Safety Equipment',
        desc: 'Personal protective equipment and safety gear to ensure miner safety and compliance with regulations.',
      },
      {
        icon: 'wrench',
        title: 'Technical Support',
        desc: 'Equipment maintenance, repair services, and technical training for mining operations.',
      },
    ],
  },
  custody: {
    label: 'Chain of Custody',
    title: 'From pit ',
    titleHighlight: 'to port.',
    subtitle:
      'Every gram traceable \u2014 verified sourcing, professional assaying, complete documentation and secure export through established international trading networks.',
    image: U('photo-1523848309072-c199db53f137', 1400),
    steps: [
      {
        num: '01',
        title: 'Source',
        tag: 'Artisanal partnerships',
        desc: 'Gold purchased directly from verified artisanal and small-scale mining cooperatives at fair market prices.',
        icon: 'users',
      },
      {
        num: '02',
        title: 'Assay',
        tag: 'Purity & valuation',
        desc: 'Professional assaying establishes exact purity and value before any transaction is agreed.',
        icon: 'scale',
      },
      {
        num: '03',
        title: 'Document',
        tag: 'Compliance & traceability',
        desc: 'Full documentation to national regulations and international standards \u2014 every gram traceable to its origin.',
        icon: 'file-check',
      },
      {
        num: '04',
        title: 'Export',
        tag: 'International markets',
        desc: 'Transparent sale into established international trading networks with secure, insured logistics.',
        icon: 'plane',
      },
    ],
    stats: [
      { value: '4', label: 'Custody Stages' },
      { value: '0', label: 'Conflict Minerals' },
      { value: '100', label: 'Documented Trades', suffix: '%' },
    ],
  },
  investment: {
    label: 'Investment Partnerships',
    title: 'Capital meets ',
    titleHighlight: 'credible mining ventures.',
    subtitle: 'Alubol Mining facilitates investment partnerships in South Sudan\u2019s mining sector.',
    body:
      'We connect investors with credible mining opportunities while ensuring projects align with national development goals and benefit local communities.',
    image: U('photo-1521791136064-7986c2920216', 1400),
    features: [
      {
        icon: 'gem',
        title: 'Proven Mineral Potential',
        desc: 'South Sudan\u2019s greenstone belts hold substantial, under-explored gold and mineral deposits.',
      },
      {
        icon: 'handshake',
        title: 'Structured Partnerships',
        desc: 'Clear joint-venture frameworks with defined roles, governance and community benefit.',
      },
      {
        icon: 'shield-check',
        title: 'Risk Mitigation',
        desc: 'Due diligence, compliance and local knowledge that de-risk entry into a frontier market.',
      },
    ],
    items: [
      { icon: 'handshake', text: 'Joint ventures with international mining companies' },
      { icon: 'mountain', text: 'Investment in mineral exploration and development' },
      { icon: 'users', text: 'Partnerships with artisanal mining cooperatives' },
      { icon: 'hard-hat', text: 'Development of mining infrastructure and support services' },
      { icon: 'graduation-cap', text: 'Technical assistance and capacity building programs' },
    ],
    cta: 'Mining Investment',
  },
  cta: {
    title: 'Build the future of ',
    titleHighlight: 'South Sudan gold.',
    body:
      'Whether you are a miner seeking fair prices, an operation that needs equipment, or an investor exploring the sector \u2014 talk to Alubol.',
    ctaLabel: 'Start a mining conversation',
    image: U('photo-1610375461246-83df859d849d', 2000),
  },
  contact: {
    email: 'info-alubol@rahamgroupcoltd.com',
    phone: '+211 927 027 056',
    phone2: '+211 988 111 520',
    headOffice: 'City Mall, Juba, South Sudan',
    fieldOps: 'Operations in mining regions across South Sudan',
  },
};

const DATA_DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DATA_DIR, 'alubol.json');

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

export async function getAlubolContent(): Promise<AlubolContent> {
  try {
    const raw = await readFile(FILE, 'utf8');
    return mergeDeep(DEFAULT_ALUBOL, JSON.parse(raw)) as AlubolContent;
  } catch {
    return DEFAULT_ALUBOL;
  }
}

export async function saveAlubolContent(input: unknown): Promise<AlubolContent> {
  const merged = mergeDeep(DEFAULT_ALUBOL, input) as AlubolContent;
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await writeFile(tmp, JSON.stringify(merged, null, 2), 'utf8');
  await rename(tmp, FILE);
  revalidatePath('/subsidiaries/alubol-mining');
  return merged;
}