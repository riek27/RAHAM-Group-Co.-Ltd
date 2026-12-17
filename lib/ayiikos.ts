// lib/ayiikos.ts
import { mkdir, readFile, writeFile, rename } from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';

export type Stat = { value: string; label: string; suffix?: string };
export type Feature = { icon: string; title: string; desc: string };
export type ServiceCard = { icon: string; title: string; desc: string; points: string[] };
export type Industry = { icon: string; title: string; desc: string };
export type Capability = { icon: string; title: string; desc: string; metric?: string };
export type SafetyItem = { title: string; body: string };
export type Project = {
  title: string; location: string; period: string; desc: string; image: string; tags: string[]; stats: Stat[];
};

export type AyiikosContent = {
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
  services: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: ServiceCard[];
  };
  capabilities: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: Capability[];
  };
  industries: {
    label: string;
    title: string;
    titleHighlight: string;
    items: Industry[];
  };
  eco: {
    label: string;
    name: string;
    tagline: string;
    body: string;
    overallGoal: string;
    mission: string;
    vision: string;
    objectives: string[];
    image: string;
    imageSecondary: string;
  };
  safety: {
    label: string;
    title: string;
    titleHighlight: string;
    intro: string;
    items: SafetyItem[];
    closing: string;
  };
  projects: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: Project[];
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

export const DEFAULT_AYIIKOS: AyiikosContent = {
  hero: {
    badge: 'Ayiikos Engineering Co. Ltd',
    title: 'Engineering Excellence & ',
    titleHighlight: 'Construction Solutions',
    subtitle: 'for Sustainable Development',
    intro:
      'A premier engineering and construction company operating across South Sudan and East Africa. As part of the RAHAM Group, we specialise in delivering high-quality infrastructure projects that drive economic development and improve community livelihoods.',
    image: U('photo-1541888946425-d81bb19240f5', 2000),
    stats: [
      { value: '192', label: 'KM Highway Built' },
      { value: '2.4M', label: 'Man-Hours' },
      { value: '0', label: 'LTI Recorded' },
      { value: '15+', label: 'Years of Delivery' },
    ],
    ctaPrimary: 'Start a project',
    ctaSecondary: 'View our work',
  },
  about: {
    label: 'About Ayiikos Engineering',
    title: 'A trusted partner for ',
    titleHighlight: 'public and private sector clients.',
    body1:
      'With expertise in civil works, building construction, and oil & gas support services, we have established ourselves as a trusted partner for both public and private sector clients. Our commitment to safety, quality, and timely delivery sets us apart in the competitive engineering landscape.',
    body2:
      'We leverage advanced engineering techniques, skilled professionals, and robust project management methodologies to ensure successful project outcomes that meet international standards and exceed client expectations.',
    body3:
      'From our headquarters in Juba, our teams deploy to sites across the region with the equipment, expertise and compliance framework to deliver on time and to specification.',
    image: U('photo-1504307651254-35680f356dfd', 1400),
    checks: [
      'Certified engineering and project management team',
      'Modern fleet of construction plant and equipment',
      'International HSE standards on every site',
      'Transparent progress reporting to clients',
      'Full regulatory and compliance handling',
      'Local workforce development and skills transfer',
    ],
  },
  services: {
    label: 'Our Services',
    title: 'Comprehensive engineering solutions for ',
    titleHighlight: 'diverse project requirements',
    subtitle: 'Six service lines delivered through specialised teams and proven methodologies.',
    items: [
      {
        icon: 'hard-hat',
        title: 'Infrastructure Development',
        desc: 'Road construction, bridge building, water systems, and public infrastructure projects that connect communities and enable economic growth.',
        points: ['Highway rehabilitation', 'Bridge and drainage works', 'Urban infrastructure', 'Water and sanitation systems'],
      },
      {
        icon: 'flame',
        title: 'Oil & Gas Support',
        desc: 'Specialised services for the oil and gas industry including facility construction, maintenance, and support infrastructure development.',
        points: ['Well-site preparation', 'Base camp construction', 'Plant hire and logistics', 'HSE-compliant site operations'],
      },
      {
        icon: 'building-2',
        title: 'Building & Civil Works',
        desc: 'Commercial and residential construction, industrial facilities, and civil engineering works executed to the highest quality standards.',
        points: ['Commercial buildings', 'Industrial facilities', 'Residential developments', 'Institutional buildings'],
      },
      {
        icon: 'clipboard-check',
        title: 'Construction Management',
        desc: 'End-to-end project management from planning and design to execution and handover, ensuring projects are delivered on time and within budget.',
        points: ['Project planning', 'Design coordination', 'Site supervision', 'Handover and commissioning'],
      },
      {
        icon: 'wrench',
        title: 'Plant Hire & Leasing',
        desc: 'A modern fleet of construction equipment available with qualified operators and full maintenance support.',
        points: ['Excavators and dozers', 'Graders and rollers', 'Cranes and lifting', 'Transport and haulage'],
      },
      {
        icon: 'pencil-ruler',
        title: 'Design & Supervision',
        desc: 'Independent feasibility, design review and site supervision to protect your investment and the integrity of the build.',
        points: ['Feasibility studies', 'Design review', 'Independent supervision', 'QA/QC oversight'],
      },
    ],
  },
  capabilities: {
    label: 'Our Capabilities',
    title: 'Built for scale, ',
    titleHighlight: 'engineered for complexity.',
    subtitle: 'Four foundational capabilities that allow us to take on projects others turn down.',
    items: [
      {
        icon: 'layers',
        title: 'Project Scale & Complexity',
        desc: 'We successfully manage projects ranging from small-scale constructions to large infrastructure developments, with the capacity to handle complex engineering challenges.',
        metric: '192 KM single corridor',
      },
      {
        icon: 'graduation-cap',
        title: 'Technical Expertise',
        desc: 'Our team includes certified engineers, project managers, and skilled technicians with expertise across multiple engineering disciplines.',
        metric: 'Certified across 6 disciplines',
      },
      {
        icon: 'settings',
        title: 'Equipment & Technology',
        desc: 'We maintain a modern fleet of construction equipment and utilise advanced engineering software for design, planning, and project management.',
        metric: '85+ vehicles deployed',
      },
      {
        icon: 'map-pin',
        title: 'Local Knowledge',
        desc: 'With deep understanding of local conditions, regulations, and community dynamics, we navigate project challenges effectively across the region.',
        metric: '3 country operations',
      },
    ],
  },
  industries: {
    label: 'Industries Served',
    title: 'Sector specialists across ',
    titleHighlight: 'four major markets.',
    items: [
      {
        icon: 'landmark',
        title: 'Government & Public Sector',
        desc: 'Infrastructure projects for national and local governments, including roads, public buildings, and utilities.',
      },
      {
        icon: 'flame',
        title: 'Oil & Gas Industry',
        desc: 'Support services for exploration companies, refineries, and distribution facilities operating across the region.',
      },
      {
        icon: 'building-2',
        title: 'Commercial Development',
        desc: 'Office buildings, retail spaces, hotels, and other commercial properties delivered to international standards.',
      },
      {
        icon: 'heart-handshake',
        title: 'Humanitarian Organisations',
        desc: 'Construction of facilities for NGOs and UN agencies operating in the region, delivered with full compliance.',
      },
    ],
  },
  eco: {
    label: 'Community & Sustainability',
    name: 'ECO-AYiiKOS',
    tagline: 'Integrated community-led interventions for socio-economic well-being, environmental sustainability, and resilience',
    body:
      'ECO-AYiiKOS is our hybrid NGO initiative — a dedicated arm of Ayiikos Engineering that channels a portion of every project into community programmes. It runs alongside our commercial operations, with its own mandate and its own accountability.',
    overallGoal:
      'To improve socio-economic well-being, environmental sustainability, and community resilience among vulnerable populations through integrated, community-led interventions.',
    mission:
      'To transform vulnerable communities by promoting sustainable waste management, creating decent employment opportunities for youth, strengthening women-led mental health and empowerment initiatives, and advancing community-driven climate resilience and infrastructure solutions.',
    vision:
      'A resilient, inclusive, and sustainable society where empowered youth and women lead thriving communities through innovative environmental solutions, improved mental wellbeing, and climate-resilient livelihoods.',
    objectives: [
      'Promote gender equality and social inclusion across all programmes',
      'Strengthen community ownership and participation in development initiatives',
      'Build partnerships with local government, private sector, and development actors',
      'Enhance capacity of youth and women as leaders and change-makers',
      'Integrate innovation and digital tools for impact and scalability',
    ],
    image: U('photo-1593113598332-cd288d649433', 1400),
    imageSecondary: U('photo-1488521799971-10a053d60f3f', 1200),
  },
  safety: {
    label: 'Safety & Compliance',
    title: 'Safety is our ',
    titleHighlight: 'highest priority.',
    intro:
      'At Ayiikos Engineering, we maintain rigorous safety protocols and compliance standards across all our operations. Our commitment has produced an outstanding track record with minimal incidents across all projects.',
    items: [
      { title: 'HSE Management System', body: 'Comprehensive Health, Safety and Environment system covering every phase of every project.' },
      { title: 'Personnel Certification', body: 'Regular safety training and certification for all personnel, from site supervisors to operators.' },
      { title: 'International Standards', body: 'Strict adherence to international construction safety standards on every engagement.' },
      { title: 'Environmental Protection', body: 'Environmental protection and sustainability practices embedded in site operations.' },
      { title: 'Quality Assurance', body: 'Quality assurance and control procedures governing every deliverable.' },
      { title: 'Incident Reporting', body: 'Transparent incident reporting and root-cause analysis to drive continuous improvement.' },
    ],
    closing:
      'Our commitment to safety has resulted in an outstanding track record with minimal incidents across all projects — including 2.4 million man-hours delivered with zero lost-time injuries on the Juba–Nimule highway.',
  },
  projects: {
    label: 'Featured Projects',
    title: 'Selected ',
    titleHighlight: 'work',
    subtitle: 'Flagship projects that demonstrate the scale, discipline and impact of Ayiikos Engineering.',
    items: [
      {
        title: 'Juba–Nimule Highway Rehabilitation',
        location: 'Juba to Nimule, South Sudan',
        period: '2023 to 2025',
        desc: 'Complete rehabilitation of 192 km of critical national trade corridor, including earthworks, pavement, drainage, bridges and road safety infrastructure. A strategic route linking South Sudan to the Port of Mombasa.',
        image: U('photo-1541888946425-d81bb19240f5', 1400),
        tags: ['Earthworks', 'Asphalt Paving', 'Bridge Works', 'Drainage'],
        stats: [
          { value: '192', label: 'KM Built' },
          { value: '2.4M', label: 'Man-Hours' },
          { value: '0', label: 'LTI Recorded' },
        ],
      },
      {
        title: 'Upper Nile Oilfield Support Services',
        location: 'Upper Nile, South Sudan',
        period: 'Ongoing since 2022',
        desc: 'Integrated oil and gas support services for international operators, including site preparation, base camp construction, heavy equipment mobilisation, transport logistics and HSE-compliant site operations.',
        image: U('photo-1582486225653-d0ed59b00db9', 1400),
        tags: ['Site Prep', 'Base Camps', 'Plant Hire', 'HSE'],
        stats: [
          { value: '14', label: 'Wellsites' },
          { value: '85+', label: 'Vehicles' },
          { value: '365', label: 'Days LTI-Free' },
        ],
      },
      {
        title: 'Juba Urban Infrastructure Programme',
        location: 'Juba, South Sudan',
        period: '2024 to 2025',
        desc: 'Urban road rehabilitation, drainage and public-space works across key corridors of the capital, delivered alongside traffic management and community liaison programmes.',
        image: U('photo-1486406146926-c627a92ad1ab', 1400),
        tags: ['Urban Roads', 'Drainage', 'Traffic Management'],
        stats: [
          { value: '42', label: 'KM of Corridors' },
          { value: '18', label: 'Intersections' },
          { value: '100', label: 'Local Jobs', suffix: '%' },
        ],
      },
    ],
  },
  cta: {
    title: 'Put a delivery team ',
    titleHighlight: 'on your project.',
    body: 'Tell us the scope and the site. Ayiikos will return a feasibility view, a timeline and a priced proposal.',
    ctaLabel: 'Start a project conversation',
    image: U('photo-1504307651254-35680f356dfd', 2000),
  },
  contact: {
    email: 'info-ayiikos@rahamgroupcoltd.com',
    phone: '+211 927 027 056',
  },
};

const DATA_DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DATA_DIR, 'ayiikos.json');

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

export async function getAyiikosContent(): Promise<AyiikosContent> {
  try {
    const raw = await readFile(FILE, 'utf8');
    return mergeDeep(DEFAULT_AYIIKOS, JSON.parse(raw)) as AyiikosContent;
  } catch {
    return DEFAULT_AYIIKOS;
  }
}

export async function saveAyiikosContent(input: unknown): Promise<AyiikosContent> {
  const merged = mergeDeep(DEFAULT_AYIIKOS, input) as AyiikosContent;
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await writeFile(tmp, JSON.stringify(merged, null, 2), 'utf8');
  await rename(tmp, FILE);
  revalidatePath('/subsidiaries/ayiikos-engineering');
  return merged;
}