// lib/about.ts
import { mkdir, readFile, writeFile, rename } from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';

export type TimelineItem = {
  year: string;
  title: string;
  desc: string;
};

export type ValueItem = {
  icon: string;
  title: string;
  desc: string;
};

export type SubsidiaryCard = {
  letter: string;
  name: string;
  legal: string;
  industry: string;
  desc: string;
  href: string;
  image: string;
};

export type StatItem = {
  value: string;
  label: string;
  suffix?: string;
};

export type AboutContent = {
  hero: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    image: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  overview: {
    label: string;
    title: string;
    titleHighlight: string;
    body1: string;
    body2: string;
    image: string;
    stats: StatItem[];
  };
  history: {
    label: string;
    title: string;
    titleHighlight: string;
    intro: string;
    disclaimer: string;
    timeline: TimelineItem[];
  };
  visionMission: {
    label: string;
    image: string;
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
  };
  values: {
    label: string;
    title: string;
    titleHighlight: string;
    items: ValueItem[];
  };
  subsidiaries: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    cards: SubsidiaryCard[];
  };
  impact: {
    label: string;
    title: string;
    titleHighlight: string;
    stats: StatItem[];
    body: string;
  };
  cta: {
    title: string;
    titleHighlight: string;
    body: string;
    ctaLabel: string;
    image: string;
  };
};

export const DEFAULT_ABOUT: AboutContent = {
  hero: {
    label: 'About RAHAM Group',
    title: 'Building enterprises. ',
    titleHighlight: 'Empowering East Africa.',
    subtitle:
      'A diversified holding group operating across engineering, humanitarian supply, trade, agriculture and mining — headquartered in Juba, with regional offices in Kigali and Nairobi.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80',
    ctaPrimary: 'Explore our businesses',
    ctaSecondary: 'Contact the group',
  },
  overview: {
    label: 'Who we are',
    title: 'A holding company, ',
    titleHighlight: 'not a single business.',
    body1:
      'RAHAM Group Co. Ltd is a diversified African holding company with five strategic subsidiaries, each operating in its own sector with dedicated management, its own clients and its own commercial discipline.',
    body2:
      'We do not compete with the companies we hold. We govern them, capitalise them and give them access to a shared network of institutional relationships, regional logistics and compliance infrastructure that no single subsidiary could afford alone.',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80',
    stats: [
      { value: '5', label: 'Strategic subsidiaries' },
      { value: '5', label: 'Operating sectors' },
      { value: '3', label: 'Countries of operation' },
      { value: '100', label: 'African-owned', suffix: '%' },
    ],
  },
  history: {
    label: 'Our journey',
    title: 'Foundation and ',
    titleHighlight: 'growth.',
    intro:
      'RAHAM Group was established to address a gap we saw across East Africa: capable operating companies held back by the lack of institutional governance, working capital and regional scale required to serve larger buyers.',
    disclaimer:
      'The milestones below reflect the arc of the group. Dates and figures should be confirmed with the board before use in investor or lender-facing material.',
    timeline: [
      {
        year: 'Foundation',
        title: 'The group is established in Juba',
        desc: 'RAHAM Group Co. Ltd is incorporated as a holding vehicle, with the first operating subsidiary launched shortly after.',
      },
      {
        year: 'Sector development',
        title: 'Expansion into engineering and trade',
        desc: 'Ayiikos Engineering and Mocha Enterprises are brought under the group, widening the operational base beyond a single line of business.',
      },
      {
        year: 'Diversification',
        title: 'Five operating subsidiaries take shape',
        desc: 'Hiba General Trading, Rabbai Agro and Alubol Mining complete the portfolio, covering the five sectors the group now operates in.',
      },
      {
        year: 'Regional growth',
        title: 'Offices in Kigali and Nairobi',
        desc: 'Coordination offices open in Rwanda and Kenya to support cross-border logistics, procurement and investment facilitation across East Africa.',
      },
    ],
  },
  visionMission: {
    label: 'Vision & mission',
    image:
      'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=80',
    visionTitle: 'Our vision',
    visionBody:
      'To build a diversified African enterprise that outlasts its founders — one that compounds value for its shareholders, its subsidiaries and the communities in which it operates.',
    missionTitle: 'Our mission',
    missionBody:
      'To provide the governance, capital, compliance and regional infrastructure that five specialist companies need to deliver reliably for institutional buyers across East Africa.',
  },
  values: {
    label: 'Core values',
    title: 'How we ',
    titleHighlight: 'operate.',
    items: [
      {
        icon: 'shield-check',
        title: 'Integrity',
        desc: 'Honest reporting, transparent dealings and a refusal to misrepresent what any part of the group can deliver.',
      },
      {
        icon: 'lightbulb',
        title: 'Innovation',
        desc: 'Practical technology adoption where it lowers cost or improves quality — not for its own sake.',
      },
      {
        icon: 'leaf',
        title: 'Sustainability',
        desc: 'Decisions made with a twenty-year horizon in mind. We would rather forgo a deal than damage a community we plan to operate in for a decade.',
      },
      {
        icon: 'award',
        title: 'Excellence',
        desc: 'The subsidiaries we hold are measured against international sector standards, not against each other.',
      },
      {
        icon: 'users',
        title: 'Empowerment',
        desc: 'Local management runs local operations. The group provides the platform; the subsidiary provides the execution.',
      },
    ],
  },
  subsidiaries: {
    label: 'The group',
    title: 'Five companies. ',
    titleHighlight: 'One holding.',
    subtitle:
      'Each subsidiary operates under its own brand and management. Click through for the operating detail.',
    cards: [
      {
        letter: 'A',
        name: 'Ayiikos Engineering',
        legal: 'Ayiikos Engineering Co. Ltd',
        industry: 'Construction · Oil & Gas Support',
        desc: 'Infrastructure, civil works and oil & gas support services across South Sudan.',
        href: '/subsidiaries/ayiikos-engineering',
        image:
          'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
      },
      {
        letter: 'H',
        name: 'Hiba General Trading',
        legal: 'Hiba General Trading Co. Ltd',
        industry: 'Humanitarian Supply · Logistics',
        desc: 'Procurement and logistics for NGOs, UN agencies and institutional buyers.',
        href: '/subsidiaries/hiba-general-trading',
        image:
          'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80',
      },
      {
        letter: 'M',
        name: 'Mocha Enterprises',
        legal: 'Mocha Enterprises Co. Ltd',
        industry: 'Import / Export · Investment',
        desc: 'Cross-border trade and investment facilitation linking East Africa to global markets.',
        href: '/subsidiaries/mocha-enterprises',
        image:
          'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=900&q=80',
      },
      {
        letter: 'R',
        name: 'Rabbai Agro',
        legal: 'Rabbai Agro Co. Ltd',
        industry: 'Agriculture · Livestock',
        desc: 'Mechanised crop farming, livestock and agro-processing in the Upper Nile region.',
        href: '/subsidiaries/rabbai-agro',
        image:
          'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=80',
      },
      {
        letter: 'A',
        name: 'Alubol Mining',
        legal: 'Alubol Mining & Investment Co. Ltd',
        industry: 'Gold Trading · Exploration',
        desc: 'Responsible gold trading, mineral exploration and mining equipment supply.',
        href: '/subsidiaries/alubol-mining',
        image:
          'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
  impact: {
    label: 'Our footprint',
    title: 'What the group ',
    titleHighlight: 'has delivered.',
    stats: [
      { value: '5', label: 'Strategic subsidiaries' },
      { value: '50+', label: 'Projects completed' },
      { value: '100+', label: 'Direct employees' },
      { value: '3', label: 'Countries of operation' },
    ],
    body:
      'Impact is measured differently in each sector: kilometres of road built in engineering, tonnes supplied in humanitarian procurement, hectares cultivated in agriculture. The numbers above are group-level indicators — detailed performance is published in each subsidiary\'s own reporting.',
  },
  cta: {
    title: 'Building Africa\'s future ',
    titleHighlight: 'through enterprise.',
    body:
      'We welcome strategic partnerships, investment conversations and collaborations with institutions that share our commitment to long-term value creation across the region.',
    ctaLabel: 'Partner with us',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2000&q=80',
  },
};

const DATA_DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DATA_DIR, 'about.json');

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

export async function getAboutContent(): Promise<AboutContent> {
  try {
    const raw = await readFile(FILE, 'utf8');
    return mergeDeep(DEFAULT_ABOUT, JSON.parse(raw)) as AboutContent;
  } catch {
    return DEFAULT_ABOUT;
  }
}

export async function saveAboutContent(input: unknown): Promise<AboutContent> {
  const merged = mergeDeep(DEFAULT_ABOUT, input) as AboutContent;
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await writeFile(tmp, JSON.stringify(merged, null, 2), 'utf8');
  await rename(tmp, FILE);
  revalidatePath('/about');
  return merged;
}