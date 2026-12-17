// lib/services.ts
import { mkdir, readFile, writeFile, rename } from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';

export type Stat = { value: string; label: string; suffix?: string };
export type Service = { icon: string; title: string; desc: string; image: string; ticks: string[]; closing: string };
export type ServiceCategory = {
  icon: string;
  label: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  watermark: string;
  items: Service[];
};
export type DeliveryStep = { num: string; title: string; tag: string; desc: string; icon: string };

export type ServicesContent = {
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
  engineering: ServiceCategory;
  humanitarian: ServiceCategory;
  agriculture: ServiceCategory;
  mining: ServiceCategory;
  delivery: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    image: string;
    steps: DeliveryStep[];
    stats: Stat[];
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
    address: string;
  };
};

const U = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const DEFAULT_SERVICES: ServicesContent = {
  hero: {
    badge: 'RAHAM Group · Our Services',
    title: 'Integrated services for ',
    titleHighlight: 'South Sudan\u2019s growth.',
    subtitle: 'engineering · humanitarian relief · agriculture · mining',
    intro:
      'From roads and buildings to relief supply chains, farms and responsible mining \u2014 RAHAM Group delivers end-to-end services through its specialised subsidiaries, combining international standards with deep local expertise.',
    image: U('photo-1477959858617-67f85cf4f1df', 2000),
    stats: [
      { value: '11', label: 'Service Lines' },
      { value: '4', label: 'Core Sectors' },
      { value: '15+', label: 'Years of Experience' },
      { value: '3', label: 'Countries of Operation' },
    ],
    ctaPrimary: 'Discuss a project',
    ctaSecondary: 'Browse services',
  },
  engineering: {
    icon: 'hard-hat',
    label: 'Engineering & Construction',
    title: 'Engineering that ',
    titleHighlight: 'stands the test of time.',
    subtitle: 'Roads, bridges, buildings and energy infrastructure \u2014 designed to international standards and built to last.',
    watermark: 'BUILD',
    items: [
      {
        icon: 'route',
        title: 'Infrastructure Development',
        desc: 'Comprehensive infrastructure development including roads, bridges, water systems, and public facilities. Our engineering solutions are designed to support economic growth and improve community livelihoods.',
        image: U('photo-1449034446853-66c86144b0ad', 1200),
        ticks: [
          'Road construction and rehabilitation',
          'Bridge design and construction',
          'Water supply and sanitation systems',
          'Public building construction',
          'Urban infrastructure development',
        ],
        closing: 'Our team uses advanced engineering techniques and follows international standards to deliver durable and sustainable infrastructure projects.',
      },
      {
        icon: 'fuel',
        title: 'Oil & Gas Support Services',
        desc: 'Specialized services for the oil and gas industry, including facility construction, maintenance, and support infrastructure.',
        image: U('photo-1518709268805-4e9042af9f23', 1200),
        ticks: [
          'Oil field facility construction',
          'Pipeline support infrastructure',
          'Maintenance and repair services',
          'Safety and compliance installations',
          'Environmental protection systems',
        ],
        closing: 'We understand the unique requirements of the oil and gas sector and deliver solutions that meet industry standards and regulatory requirements.',
      },
      {
        icon: 'building-2',
        title: 'Building & Civil Works',
        desc: 'Commercial and residential construction, industrial facilities, and civil engineering works executed to the highest quality standards.',
        image: U('photo-1541888946425-d81bb19240f5', 1200),
        ticks: [
          'Commercial building construction',
          'Residential development projects',
          'Industrial facility construction',
          'Renovation and rehabilitation works',
          'Structural engineering solutions',
        ],
        closing: 'We combine technical expertise with practical experience to deliver buildings and structures that are safe, functional, and aesthetically pleasing.',
      },
    ],
  },
  humanitarian: {
    icon: 'life-buoy',
    label: 'Humanitarian & Logistics',
    title: 'Supplies that ',
    titleHighlight: 'reach the last mile.',
    subtitle: 'Rapid, reliable procurement and end-to-end logistics for organisations operating in the world\u2019s toughest environments.',
    watermark: 'RELIEF',
    items: [
      {
        icon: 'heart-handshake',
        title: 'Humanitarian Procurement',
        desc: 'Comprehensive procurement services for NGOs, UN agencies, and humanitarian organizations operating in challenging environments.',
        image: U('photo-1593113598332-cd288d649433', 1200),
        ticks: [
          'Sourcing of essential commodities',
          'Medical and health supplies procurement',
          'Emergency relief items sourcing',
          'Quality assurance and verification',
          'Supplier vetting and management',
        ],
        closing: 'We understand the urgency and specificity of humanitarian operations and have established reliable supply chains for rapid response.',
      },
      {
        icon: 'warehouse',
        title: 'Logistics & Warehousing',
        desc: 'End-to-end logistics solutions including transportation, warehousing, and distribution services for humanitarian and commercial clients.',
        image: U('photo-1553413077-190dd305871c', 1200),
        ticks: [
          'Transportation management (road, air, river)',
          'Secure warehousing facilities',
          'Inventory management systems',
          'Last-mile distribution',
          'Customs clearance services',
        ],
        closing: 'We have extensive experience operating in remote and challenging environments, ensuring supplies reach their intended destinations safely and efficiently.',
      },
    ],
  },
  agriculture: {
    icon: 'wheat',
    label: 'Agriculture & Food Security',
    title: 'From seed ',
    titleHighlight: 'to shelf.',
    subtitle: 'Commercial farming, livestock and agro-processing that strengthen food security and rural livelihoods.',
    watermark: 'GROW',
    items: [
      {
        icon: 'sprout',
        title: 'Crop Production',
        desc: 'Commercial crop farming and support for smallholder farmers to enhance food security and agricultural productivity.',
        image: U('photo-1625246333195-78d9c38ad449', 1200),
        ticks: [
          'Staple food crop cultivation (sorghum, maize, millet)',
          'Commercial horticulture production',
          'Cash crop development (sesame, groundnuts)',
          'Seed multiplication and distribution',
          'Agricultural extension services',
        ],
        closing: 'We employ modern agricultural techniques while respecting traditional knowledge to maximize yields and sustainability.',
      },
      {
        icon: 'beef',
        title: 'Livestock Development',
        desc: 'Comprehensive livestock and poultry production services for meat, dairy, and egg production.',
        image: U('photo-1570042225831-d98fa7577f1e', 1200),
        ticks: [
          'Commercial cattle farming',
          'Poultry production (eggs and meat)',
          'Goat and sheep rearing',
          'Animal health and veterinary services',
          'Livestock breeding programs',
        ],
        closing: 'We focus on improving animal productivity through better breeding, feeding, and health management practices.',
      },
      {
        icon: 'factory',
        title: 'Agro-Processing',
        desc: 'Value addition through processing of agricultural products to extend shelf life and capture more market value.',
        image: U('photo-1550583724-b2692b85b150', 1200),
        ticks: [
          'Grain milling and processing',
          'Dairy processing (milk, yogurt, cheese)',
          'Food packaging and preservation',
          'Quality control and certification',
          'Market linkage development',
        ],
        closing: 'We help farmers and agribusinesses transform raw agricultural products into higher-value processed goods for local and export markets.',
      },
    ],
  },
  mining: {
    icon: 'gem',
    label: 'Mining & Investment',
    title: 'Resources developed ',
    titleHighlight: 'responsibly.',
    subtitle: 'Ethical gold trading, equipment supply and investment facilitation that benefit local communities.',
    watermark: 'MINE',
    items: [
      {
        icon: 'gem',
        title: 'Gold & Mineral Trading',
        desc: 'Ethical and transparent gold trading services connecting artisanal miners with international markets.',
        image: U('photo-1610375461246-83df859d849d', 1200),
        ticks: [
          'Gold purchasing and assaying',
          'Mineral valuation and certification',
          'International marketing and sales',
          'Compliance and documentation',
          'Fair trade practices',
        ],
        closing: 'We ensure that mineral trading benefits local communities while meeting international standards.',
      },
      {
        icon: 'hammer',
        title: 'Mining Equipment Supply',
        desc: 'Supply of mining machinery, equipment, and safety gear for various scales of mining operations.',
        image: U('photo-1578328819058-b69f3a3b0f6b', 1200),
        ticks: [
          'Heavy mining equipment',
          'Mineral processing plants',
          'Safety and protective equipment',
          'Tools and accessories',
          'Technical support and training',
        ],
        closing: 'Our equipment solutions help improve mining efficiency, safety, and environmental compliance across different mining operations.',
      },
      {
        icon: 'handshake',
        title: 'Investment Facilitation',
        desc: 'Connecting investors with credible opportunities in South Sudan\u2019s growing sectors.',
        image: U('photo-1521791136064-7986c2920216', 1200),
        ticks: [
          'Investment opportunity identification',
          'Market research and due diligence',
          'Partnership facilitation',
          'Regulatory guidance',
          'Risk assessment and mitigation',
        ],
        closing: 'We help investors navigate the South Sudanese market while ensuring projects align with national development priorities and benefit local communities.',
      },
    ],
  },
  delivery: {
    label: 'How We Deliver',
    title: 'One standard, ',
    titleHighlight: 'every engagement.',
    subtitle:
      'Whatever the sector, every RAHAM engagement follows the same disciplined path \u2014 scoped, planned, executed and handed over with full documentation.',
    image: U('photo-1581094794329-c8112a89af12', 1400),
    steps: [
      {
        num: '01',
        title: 'Scope',
        tag: 'Listen & assess',
        desc: 'We start with your requirements, site realities and compliance obligations \u2014 then define the work precisely.',
        icon: 'clipboard-list',
      },
      {
        num: '02',
        title: 'Plan',
        tag: 'Design & resource',
        desc: 'Drawings, sourcing plans, budgets and timelines \u2014 documented and agreed before work begins.',
        icon: 'pencil-ruler',
      },
      {
        num: '03',
        title: 'Execute',
        tag: 'Build & deliver',
        desc: 'Qualified teams, quality checks and safety standards at every stage of implementation.',
        icon: 'hard-hat',
      },
      {
        num: '04',
        title: 'Handover',
        tag: 'Verify & support',
        desc: 'Inspection, documentation, training and after-delivery support \u2014 we stay accountable.',
        icon: 'badge-check',
      },
    ],
    stats: [
      { value: '4', label: 'Delivery Stages' },
      { value: '1', label: 'Accountable Team' },
      { value: '100', label: 'Documented Handover', suffix: '%' },
    ],
  },
  cta: {
    title: 'Tell us what you need ',
    titleHighlight: 'built, moved or grown.',
    body: 'One conversation routes you to the right subsidiary team \u2014 with a scope, a plan and a timeline.',
    ctaLabel: 'Start a project conversation',
    image: U('photo-1477959858617-67f85cf4f1df', 2000),
  },
  contact: {
    email: 'info@rahamgroupcoltd.com',
    phone: '+211 927 027 056',
    address: 'City Mall, Juba, South Sudan',
  },
};

const DATA_DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DATA_DIR, 'services.json');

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

export async function getServicesContent(): Promise<ServicesContent> {
  try {
    const raw = await readFile(FILE, 'utf8');
    return mergeDeep(DEFAULT_SERVICES, JSON.parse(raw)) as ServicesContent;
  } catch {
    return DEFAULT_SERVICES;
  }
}

export async function saveServicesContent(input: unknown): Promise<ServicesContent> {
  const merged = mergeDeep(DEFAULT_SERVICES, input) as ServicesContent;
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await writeFile(tmp, JSON.stringify(merged, null, 2), 'utf8');
  await rename(tmp, FILE);
  revalidatePath('/services');
  return merged;
}