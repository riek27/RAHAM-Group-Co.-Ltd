// lib/projects.ts
import { mkdir, readFile, writeFile, rename } from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';

export type Stat = { value: string; label: string; suffix?: string };
export type Project = {
  title: string;
  client: string;
  location: string;
  year: string;
  status: string;
  progress: string;
  desc: string;
  image: string;
  points: string[];
  tags: string[];
  stats: Stat[];
};
export type ProjectSector = {
  icon: string;
  label: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  watermark: string;
  items: Project[];
};

export type ProjectsContent = {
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
  engineering: ProjectSector;
  humanitarian: ProjectSector;
  agriculture: ProjectSector;
  mining: ProjectSector;
  impact: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    image: string;
    stats: Stat[];
    points: string[];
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

export const DEFAULT_PROJECTS: ProjectsContent = {
  hero: {
    badge: 'RAHAM Group · Project Portfolio',
    title: 'Proof of delivery, ',
    titleHighlight: 'project by project.',
    subtitle: 'engineering · relief logistics · agriculture · mining',
    intro:
      'A growing record of work across South Sudan\u2019s core sectors \u2014 each project scoped, priced and documented before work begins, executed to international standards, and handed over with verified quantities and signed milestones.',
    image: U('photo-1504307651254-35680f356dfd', 2000),
    stats: [
      { value: '8', label: 'Portfolio Projects' },
      { value: '4', label: 'Sectors Delivered' },
      { value: '100', label: 'Documented Handover', suffix: '%' },
      { value: '3', label: 'Countries' },
    ],
    ctaPrimary: 'Submit a project brief',
    ctaSecondary: 'Browse the portfolio',
  },
  engineering: {
    icon: 'hard-hat',
    label: 'Engineering & Construction',
    title: 'Works that ',
    titleHighlight: 'carry the load.',
    subtitle: 'Commercial builds and heavy civil works \u2014 engineered, executed and documented to standard.',
    watermark: 'WORKS',
    items: [
      {
        title: 'City Mall Commercial Complex',
        client: 'Private Developer · Juba',
        location: 'Juba, South Sudan',
        year: '2023',
        status: 'Completed',
        progress: '100',
        desc: 'Design-and-build delivery of a multi-storey commercial complex in central Juba \u2014 from structural frame and civil works through MEP coordination, finishes and a fully documented turnkey handover.',
        image: U('photo-1541888946425-d81bb19240f5', 1200),
        points: [
          'Structural and civil works to international codes',
          'MEP coordination and services integration',
          'Finishes, fit-out and commissioning',
          'As-built drawings and handover documentation',
        ],
        tags: ['Commercial', 'Design & Build', 'Turnkey'],
        stats: [
          { value: '12,000', label: 'Built Area', suffix: ' m\u00B2' },
          { value: '18', label: 'Build Months' },
          { value: '250+', label: 'Local Jobs' },
        ],
      },
      {
        title: 'White Nile Bridge Works',
        client: 'Infrastructure Programme',
        location: 'Juba\u2013Bor Corridor',
        year: '2024',
        status: 'Ongoing',
        progress: '62',
        desc: 'Structural assessment, span rehabilitation and approach-road works on a key White Nile crossing \u2014 restoring safe load capacity and year-round connectivity along the corridor.',
        image: U('photo-1449034446853-66c86144b0ad', 1200),
        points: [
          'Full structural assessment and load rating',
          'Span rehabilitation and bearing replacement',
          'Approach road and drainage works',
          'Safety systems and traffic management',
        ],
        tags: ['Bridge', 'Rehabilitation', 'Heavy Civil'],
        stats: [
          { value: '86', label: 'Span Length', suffix: ' m' },
          { value: '2', label: 'Traffic Lanes' },
          { value: '40+', label: 'Crew On Site' },
        ],
      },
    ],
  },
  humanitarian: {
    icon: 'life-buoy',
    label: 'Humanitarian & Logistics',
    title: 'Supplies that ',
    titleHighlight: 'arrive where it matters.',
    subtitle: 'Procurement pipelines and last-mile networks built for the world\u2019s toughest operating environments.',
    watermark: 'RELIEF',
    items: [
      {
        title: 'Emergency Relief Supply Pipeline',
        client: 'UN Agencies & INGOs',
        location: 'Juba · Field Hubs',
        year: '2024',
        status: 'Ongoing',
        progress: '78',
        desc: 'Framework procurement of food, WASH and medical commodities for humanitarian partners \u2014 a vetted supplier network with quality verification, kitting and rapid dispatch built for emergency timelines.',
        image: U('photo-1593113598332-cd288d649433', 1200),
        points: [
          'Vetted supplier network with frame agreements',
          'Quality assurance and pre-dispatch verification',
          'Kitting, palletisation and labelling',
          '48-hour rapid dispatch capability',
        ],
        tags: ['Procurement', 'WASH', 'Medical'],
        stats: [
          { value: '9k+', label: 'Relief Kits' },
          { value: '48h', label: 'Dispatch Window' },
          { value: '30+', label: 'Vetted Suppliers' },
        ],
      },
      {
        title: 'Last-Mile Distribution Network',
        client: 'Humanitarian Consortia',
        location: 'Upper Nile · Jonglei',
        year: '2023',
        status: 'Completed',
        progress: '100',
        desc: 'Secure warehousing and multi-modal last-mile distribution into remote counties \u2014 road and river routing, live inventory management and proof-of-delivery on every consignment.',
        image: U('photo-1553413077-190dd305871c', 1200),
        points: [
          'Secure field warehousing with access control',
          'Road and river routing with contingency plans',
          'Inventory management and stock reporting',
          'Proof of delivery and reconciliation',
        ],
        tags: ['Logistics', 'Warehousing', 'River Transport'],
        stats: [
          { value: '6', label: 'Field Warehouses' },
          { value: '14', label: 'Routes Operated' },
          { value: '99', label: 'On-Time Delivery', suffix: '%' },
        ],
      },
    ],
  },
  agriculture: {
    icon: 'wheat',
    label: 'Agriculture & Food Security',
    title: 'Harvests that ',
    titleHighlight: 'compound over time.',
    subtitle: 'Commercial farming and value-chain programmes that pair productivity with smallholder livelihoods.',
    watermark: 'HARVEST',
    items: [
      {
        title: 'Rejaf Mechanised Grain Farm',
        client: 'Rabbai Agro · Own Venture',
        location: 'Rejaf, Central Equatoria',
        year: '2024',
        status: 'Ongoing',
        progress: '55',
        desc: 'Commercial sorghum and maize production with a smallholder outgrower scheme \u2014 mechanised land preparation, certified seed, training and aggregation that lift yields across the whole catchment.',
        image: U('photo-1625246333195-78d9c38ad449', 1200),
        points: [
          'Mechanised land preparation and planting',
          'Certified seed and input supply',
          'Outgrower training and extension services',
          'Aggregation, drying and storage',
        ],
        tags: ['Grain', 'Outgrower', 'Mechanised'],
        stats: [
          { value: '1,200', label: 'Under Cultivation', suffix: ' ha' },
          { value: '850+', label: 'Smallholders' },
          { value: '3', label: 'Harvest Cycles' },
        ],
      },
      {
        title: 'Upper Nile Dairy Development',
        client: 'Rabbai Agro · Partner Farms',
        location: 'Malakal, Upper Nile',
        year: '2025',
        status: 'In development',
        progress: '25',
        desc: 'A dairy value chain from herd to shelf \u2014 improved husbandry and veterinary programmes, village milk collection with cold chain, and a pasteurisation line serving urban markets.',
        image: U('photo-1570042225831-d98fa7577f1e', 1200),
        points: [
          'Herd improvement and modern husbandry',
          'Veterinary and vaccination programme',
          'Village collection points with cold chain',
          'Pasteurisation and packaging line',
        ],
        tags: ['Dairy', 'Cold Chain', 'Processing'],
        stats: [
          { value: '300', label: 'Head of Cattle' },
          { value: '2,000', label: 'Daily Capacity', suffix: ' L' },
          { value: '12', label: 'Collection Points' },
        ],
      },
    ],
  },
  mining: {
    icon: 'gem',
    label: 'Mining & Investment',
    title: 'Resources handled ',
    titleHighlight: 'the right way.',
    subtitle: 'Traceable gold sourcing and equipment deployment that keep communities and compliance first.',
    watermark: 'GOLD',
    items: [
      {
        title: 'Artisanal Gold Sourcing Programme',
        client: 'Alubol Mining · Cooperatives',
        location: 'Mining Regions, South Sudan',
        year: '2024',
        status: 'Ongoing',
        progress: '84',
        desc: 'Fair-price purchasing from artisanal cooperatives with on-site assaying and full chain-of-custody documentation \u2014 traceable, conflict-free gold moving into international markets.',
        image: U('photo-1610375461246-83df859d849d', 1200),
        points: [
          'Cooperative agreements at fair market prices',
          'On-site assaying and valuation',
          'Chain-of-custody documentation per lot',
          'Compliant, insured international export',
        ],
        tags: ['Gold', 'Traceability', 'Fair Trade'],
        stats: [
          { value: '350+', label: 'Partner Miners' },
          { value: '100', label: 'Traceable Gold', suffix: '%' },
          { value: '0', label: 'Conflict Minerals' },
        ],
      },
      {
        title: 'Mining Equipment Fleet Deployment',
        client: 'Alubol Mining · Client Sites',
        location: 'Field Operations',
        year: '2023',
        status: 'Completed',
        progress: '100',
        desc: 'Sourcing, import and commissioning of excavators, processing plants and safety equipment across client sites \u2014 with operator training and maintenance agreements that keep fleets running.',
        image: U('photo-1578328819058-b69f3a3b0f6b', 1200),
        points: [
          'Fleet sourcing, import and logistics',
          'On-site commissioning and testing',
          'Operator and safety training',
          'Maintenance and spares agreements',
        ],
        tags: ['Equipment', 'Commissioning', 'Training'],
        stats: [
          { value: '12+', label: 'Equipment Lines' },
          { value: '4', label: 'Sites Equipped' },
          { value: '24/7', label: 'Technical Support' },
        ],
      },
    ],
  },
  impact: {
    label: 'The Delivery Record',
    title: 'Numbers that ',
    titleHighlight: 'hold up to scrutiny.',
    subtitle:
      'Every engagement closes with verified quantities, signed milestones and complete documentation. This is the ledger we keep \u2014 and the standard every new project is measured against.',
    image: U('photo-1523848309072-c199db53f137', 1400),
    stats: [
      { value: '8', label: 'Projects in Portfolio' },
      { value: '4', label: 'Sectors Covered' },
      { value: '25+', label: 'Verified Milestones' },
      { value: '100', label: 'Signed Handovers', suffix: '%' },
    ],
    points: [
      'Every project scoped, priced and documented before work begins',
      'Independent quality verification at every milestone',
      'Local employment and skills transfer built into delivery',
      'Full compliance with national and international standards',
    ],
  },
  cta: {
    title: 'Have a project in mind? ',
    titleHighlight: 'Let\u2019s scope it properly.',
    body:
      'Send us the brief \u2014 sector, site and timeline \u2014 and we will come back with a scope, a budget view and a delivery plan.',
    ctaLabel: 'Submit a project brief',
    image: U('photo-1504307651254-35680f356dfd', 2000),
  },
  contact: {
    email: 'info@rahamgroupcoltd.com',
    phone: '+211 927 027 056',
    address: 'City Mall, Juba, South Sudan',
  },
};

const DATA_DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DATA_DIR, 'projects.json');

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

export async function getProjectsContent(): Promise<ProjectsContent> {
  try {
    const raw = await readFile(FILE, 'utf8');
    return mergeDeep(DEFAULT_PROJECTS, JSON.parse(raw)) as ProjectsContent;
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function saveProjectsContent(input: unknown): Promise<ProjectsContent> {
  const merged = mergeDeep(DEFAULT_PROJECTS, input) as ProjectsContent;
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await writeFile(tmp, JSON.stringify(merged, null, 2), 'utf8');
  await rename(tmp, FILE);
  revalidatePath('/projects');
  return merged;
}