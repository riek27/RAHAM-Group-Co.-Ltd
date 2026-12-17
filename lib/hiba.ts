// lib/hiba.ts
import { mkdir, readFile, writeFile, rename } from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';

export type Stat = { value: string; label: string; suffix?: string };
export type ServiceCard = { icon: string; title: string; desc: string; points: string[] };
export type EmergencyItem = { title: string; body: string };

export type HibaContent = {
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
  ngoServices: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: ServiceCard[];
  };
  logistics: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: ServiceCard[];
  };
  procurement: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: ServiceCard[];
  };
  emergency: {
    label: string;
    title: string;
    tagline: string;
    intro: string;
    items: EmergencyItem[];
    image: string;
    imageSecondary: string;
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

export const DEFAULT_HIBA: HibaContent = {
  hero: {
    badge: 'Hiba General Trading Co. Ltd',
    title: 'Reliable humanitarian ',
    titleHighlight: 'supply chain solutions',
    subtitle: 'for challenging environments',
    intro:
      'Hiba General Trading specialises in humanitarian supply chain management — procurement, logistics and last-mile delivery for NGOs, UN agencies and humanitarian organisations operating across South Sudan and East Africa.',
    image: U('photo-1593113598332-cd288d649433', 2000),
    stats: [
      { value: '40+', label: 'Institutional Clients' },
      { value: '12k', label: 'Tonnes Supplied' },
      { value: '48h', label: 'Emergency Mobilisation' },
      { value: '15+', label: 'Years in the Sector' },
    ],
    ctaPrimary: 'Request a supply quote',
    ctaSecondary: 'View our capabilities',
  },
  about: {
    label: 'About Hiba General Trading',
    title: 'Serving the humanitarian sector ',
    titleHighlight: 'with discipline and reach.',
    body1:
      'Hiba General Trading Co. Ltd specialises in humanitarian supply chain management, providing essential procurement and logistics services to NGOs, UN agencies and humanitarian organisations operating in South Sudan and across East Africa.',
    body2:
      'With extensive experience in challenging operational environments, we have developed robust systems for sourcing, transporting and delivering critical supplies where they are needed most. Our network of suppliers and logistics partners enables us to respond quickly to emergency situations while maintaining the highest standards of quality and accountability.',
    body3:
      'We understand the unique requirements of humanitarian operations and are committed to supporting the vital work of organisations that serve vulnerable communities.',
    image: U('photo-1578575437130-527eed3abbec', 1400),
    checks: [
      'NGO and UN compliant procurement processes',
      'Full documentation and traceability on every consignment',
      'Pre-positioned stock in strategic locations',
      '24/7 emergency mobilisation capability',
      'Regional logistics network across South Sudan and East Africa',
      'Experienced staff with deep humanitarian sector knowledge',
    ],
  },
  ngoServices: {
    label: 'NGO Supply Services',
    title: 'Comprehensive procurement for ',
    titleHighlight: 'humanitarian organisations',
    subtitle: 'Four core supply lines covering the essentials relief programmes depend on.',
    items: [
      {
        icon: 'package',
        title: 'Essential Commodities',
        desc: 'Procurement and supply of food items, medical supplies, shelter materials and other essential commodities for humanitarian operations.',
        points: ['Food items and dry rations', 'Medical supplies and PPE', 'Shelter materials and tarpaulins', 'Fuel and lubricants'],
      },
      {
        icon: 'droplets',
        title: 'WASH Supplies',
        desc: 'Water, sanitation and hygiene equipment and supplies for emergency response and development programmes.',
        points: ['Water treatment chemicals', 'Sanitation infrastructure', 'Hygiene kits', 'Borehole and pump equipment'],
      },
      {
        icon: 'blanket',
        title: 'Non-Food Items',
        desc: 'Distribution of non-food items including blankets, kitchen sets and other household essentials for displaced populations.',
        points: ['Blankets and bedding', 'Kitchen sets', 'Mosquito nets', 'Household essentials'],
      },
      {
        icon: 'users',
        title: 'Programme Support',
        desc: 'Supply of equipment and materials for education, protection, livelihood and other humanitarian programme activities.',
        points: ['Education materials', 'Protection equipment', 'Livelihood inputs', 'Office and field supplies'],
      },
    ],
  },
  logistics: {
    label: 'Humanitarian Logistics',
    title: 'Movement that reaches ',
    titleHighlight: 'the last mile.',
    subtitle: 'End-to-end logistics designed for the conditions on the ground.',
    items: [
      {
        icon: 'truck',
        title: 'Transportation Management',
        desc: 'Efficient coordination of road, air and river transport to deliver supplies to remote and hard-to-reach locations across South Sudan.',
        points: ['Road freight convoys', 'Air cargo charter', 'River transport on the White Nile', 'Multi-modal routing'],
      },
      {
        icon: 'file-check',
        title: 'Customs Clearance',
        desc: 'Expert handling of customs procedures and documentation for imports, ensuring timely clearance of humanitarian cargo.',
        points: ['Duty exemption processing', 'Border documentation', 'Tax clearance handling', 'Import permit facilitation'],
      },
      {
        icon: 'warehouse',
        title: 'Warehousing Solutions',
        desc: 'Secure storage facilities with proper inventory management systems for pre-positioning and distribution of supplies.',
        points: ['Secure storage facilities', 'Inventory management systems', 'Cold-chain options', 'Pre-positioning services'],
      },
      {
        icon: 'map-pin',
        title: 'Last-Mile Delivery',
        desc: 'Specialised capabilities for final distribution to project sites, including community-level delivery coordination.',
        points: ['Project site delivery', 'Community distribution', 'Distribution coordination', 'Delivery confirmation reporting'],
      },
    ],
  },
  procurement: {
    label: 'Procurement Services',
    title: 'Sourcing with ',
    titleHighlight: 'standards and speed.',
    subtitle: 'The discipline behind every consignment we handle.',
    items: [
      {
        icon: 'search',
        title: 'Strategic Sourcing',
        desc: 'Identification and vetting of reliable suppliers for quality goods at competitive prices across regional and international markets.',
        points: ['Supplier identification', 'Competitive bidding', 'Vetting and qualification', 'Price benchmarking'],
      },
      {
        icon: 'shield-check',
        title: 'Quality Assurance',
        desc: 'Rigorous quality control processes to ensure all supplies meet international standards and specifications.',
        points: ['Pre-shipment inspection', 'Standards compliance', 'Batch testing', 'Certificate verification'],
      },
      {
        icon: 'workflow',
        title: 'Supply Chain Coordination',
        desc: 'End-to-end management of the supply chain from sourcing to final delivery, with full visibility at each stage.',
        points: ['Planning and scheduling', 'Status tracking', 'Risk management', 'Stakeholder reporting'],
      },
      {
        icon: 'clipboard-check',
        title: 'Documentation & Compliance',
        desc: 'Comprehensive documentation and compliance with donor requirements and regulatory standards for every shipment.',
        points: ['Donor reporting packages', 'Regulatory compliance', 'Audit-ready documentation', 'Framework paperwork'],
      },
    ],
  },
  emergency: {
    label: 'Emergency Response Capability',
    title: 'Rapid response, ',
    tagline: 'when every hour counts.',
    intro:
      'Hiba General Trading maintains dedicated emergency response capabilities to support rapid humanitarian interventions. Our team has supported emergency responses to floods, conflict displacement and other humanitarian crises across South Sudan — including pre-positioned stock, standby transport and a 24-hour operations desk.',
    items: [
      { title: '24/7 Emergency Desk', body: 'Round-the-clock procurement and logistics support for crisis response, with staff on standby at all hours.' },
      { title: 'Pre-Positioned Stock', body: 'Strategic reserves of relief commodities held in secure locations for immediate mobilisation when a crisis hits.' },
      { title: 'Rapid Assessment Teams', body: 'Deployable teams for emergency assessments that can be on the ground within 48 hours of a crisis declaration.' },
      { title: 'Established Transport Network', body: 'Pre-qualified air and ground transport providers ready to move on short notice, even into restricted areas.' },
      { title: 'Hard-to-Reach Experience', body: 'Proven track record operating in conflict-affected and remote areas where access is the primary constraint.' },
      { title: 'Donor Compliance Under Pressure', body: 'Full documentation and compliance maintained even during rapid response — audit-ready from day one.' },
    ],
    image: U('photo-1593113598332-cd288d649433', 1400),
    imageSecondary: U('photo-1469571486292-0ba58a3f068b', 1200),
  },
  cta: {
    title: 'Start a supply ',
    titleHighlight: 'conversation.',
    body: 'Share your commodity list, delivery points and timeline. Hiba will confirm sourcing, lead times and documentation requirements within one working day.',
    ctaLabel: 'Request a supply quote',
    image: U('photo-1578575437130-527eed3abbec', 2000),
  },
  contact: {
    email: 'info-hiba@rahamgroupcoltd.com',
    phone: '+211 927 027 056',
  },
};

const DATA_DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DATA_DIR, 'hiba.json');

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

export async function getHibaContent(): Promise<HibaContent> {
  try {
    const raw = await readFile(FILE, 'utf8');
    return mergeDeep(DEFAULT_HIBA, JSON.parse(raw)) as HibaContent;
  } catch {
    return DEFAULT_HIBA;
  }
}

export async function saveHibaContent(input: unknown): Promise<HibaContent> {
  const merged = mergeDeep(DEFAULT_HIBA, input) as HibaContent;
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await writeFile(tmp, JSON.stringify(merged, null, 2), 'utf8');
  await rename(tmp, FILE);
  revalidatePath('/subsidiaries/hiba-general-trading');
  return merged;
}