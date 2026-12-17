// lib/news.ts
import { mkdir, readFile, writeFile, rename } from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';

export type Stat = { value: string; label: string; suffix?: string };
export type NewsArticle = {
  title: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  excerpt: string;
  body: string[];
  image: string;
  tags: string[];
};

export type NewsContent = {
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    intro: string;
    image: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  feed: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    emptyTitle: string;
    emptyBody: string;
    items: NewsArticle[];
  };
  press: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    image: string;
    points: string[];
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

export const DEFAULT_NEWS: NewsContent = {
  hero: {
    badge: 'RAHAM Group · Newsroom',
    title: 'News from ',
    titleHighlight: 'the ground up.',
    subtitle: 'stories · milestones · announcements',
    intro:
      'Dispatches from our farms, sites, warehouses and trading desks \u2014 what RAHAM Group is building, delivering and learning across South Sudan, written by the teams doing the work.',
    image: U('photo-1477959858617-67f85cf4f1df', 2000),
    ctaPrimary: 'Pitch a story',
    ctaSecondary: 'Read the latest',
  },
  feed: {
    label: 'Latest Stories',
    title: 'What\u2019s happening ',
    titleHighlight: 'across the group.',
    subtitle: 'Filter by topic, search the archive, and open any story to read it in full.',
    emptyTitle: 'No stories match your filters',
    emptyBody: 'Try a different search term or topic \u2014 or clear the filters to see everything we\u2019ve published.',
    items: [
      {
        title: 'RAHAM Group Commissions City Mall Commercial Complex in Juba',
        category: 'Engineering',
        date: '2026-12-10',
        author: 'RAHAM Communications',
        readTime: '4 min read',
        excerpt:
          'The 12,000 m\u00B2 design-and-build development has been handed over with full as-built documentation, creating more than 250 local jobs during construction and adding a major commercial landmark to central Juba.',
        image: U('photo-1541888946425-d81bb19240f5', 1200),
        body: [
          'RAHAM Group has completed and handed over the City Mall Commercial Complex in central Juba, delivering 12,000 square metres of lettable commercial space across a multi-storey frame built to international structural codes. The project was executed as a single design-and-build contract, keeping one accountable team from foundation to commissioning.',
          'The structural package \u2014 reinforced concrete frame, shear walls and long-span floor plates \u2014 was coordinated with mechanical, electrical and plumbing services from the first drawing set, avoiding the clashes and rework that typically inflate budgets on complex builds. Fire, power, water and ventilation systems were commissioned and tested before handover.',
          'More than 250 South Sudanese workers were employed across the build, with structured on-the-job training in formwork, steel fixing, MEP installation and site safety. A dedicated skills-transfer log records every certification earned during the project \u2014 capacity that stays in the local market long after the scaffolding comes down.',
          'The handover pack includes as-built drawings, commissioning certificates, warranties and a maintenance schedule for the facility team. Every milestone was verified and signed before payment release \u2014 the same documented delivery standard the group applies across all of its engineering work.',
          'With the complex now operational, the group\u2019s engineering division is turning to the next phase of its pipeline: bridge rehabilitation on the Juba\u2013Bor corridor and a series of public-facility upgrades scheduled for the coming year.',
        ],
        tags: ['Construction', 'Juba', 'Milestone'],
      },
      {
        title: 'Rejaf Grain Farm Completes Second Harvest with 850 Smallholder Partners',
        category: 'Agriculture',
        date: '2026-11-28',
        author: 'Rabbai Agro Desk',
        readTime: '3 min read',
        excerpt:
          'Rabbai Agro\u2019s mechanised grain programme in Rejaf has brought in its second sorghum and maize harvest, with outgrower yields rising across the 850-farmer network and new drying and storage capacity coming online.',
        image: U('photo-1625246333195-78d9c38ad449', 1200),
        body: [
          'Rabbai Agro Co. Ltd has completed the second harvest on its 1,200-hectare mechanised grain farm in Rejaf, Central Equatoria, with sorghum and maize yields improving on both the commercial block and the surrounding outgrower network of more than 850 smallholder farmers.',
          'The season\u2019s gains came from three deliberate changes: certified seed distributed through the outgrower scheme, mechanised land preparation timed to the rains, and extension officers embedded in farming groups through the whole cycle rather than only at planting.',
          'Post-harvest handling has been the quiet revolution. New aggregation points with drying slabs and improved storage mean grain is no longer lost to moisture and pests in the weeks after harvest \u2014 the period where smallholder margins have historically disappeared.',
          'The aggregated crop is being milled through Rabbai\u2019s processing line for local flour markets, keeping value addition \u2014 and the jobs that come with it \u2014 inside the community rather than exporting raw grain.',
          'Planning for the third season is already underway, with sesame and groundnut blocks added to the rotation and a seed-multiplication plot that will make the programme\u2019s certified seed self-sustaining.',
        ],
        tags: ['Food Security', 'Rabbai Agro', 'Harvest'],
      },
      {
        title: 'Alubol Mining Signs Traceability Pact with Artisanal Cooperatives',
        category: 'Mining',
        date: '2026-11-14',
        author: 'Alubol Mining Desk',
        readTime: '4 min read',
        excerpt:
          'Alubol Mining has formalised fair-price purchasing and full chain-of-custody documentation with artisanal cooperatives representing more than 350 miners \u2014 a binding commitment to conflict-free, traceable gold.',
        image: U('photo-1610375461246-83df859d849d', 1200),
        body: [
          'Alubol Mining & Investment Co. Ltd has signed a traceability and fair-pricing pact with artisanal mining cooperatives representing more than 350 miners across its operating regions, formalising the responsible-sourcing practices the company has built its gold trading around.',
          'Under the agreement, every lot purchased is assayed on site, valued transparently against prevailing market prices, and logged with a chain-of-custody record that follows it from the cooperative to export. No lot enters the trading pipeline without verified origin.',
          'The pact also commits Alubol to community benefit terms: pricing published at the point of purchase, safety equipment supplied through the company\u2019s equipment division, and a standing channel for cooperatives to raise grievances directly with management.',
          'For international buyers, the documentation package meets the compliance expectations of established trading networks \u2014 certificates of origin, assay records and full transaction documentation travel with every shipment.',
          'The company says the model is designed to prove that ethical sourcing and commercial returns are not in tension: traceable gold commands better prices, and better prices are what keep miners in the formal, documented chain.',
        ],
        tags: ['Gold', 'Traceability', 'Alubol'],
      },
    ],
  },
  press: {
    label: 'Media & Press',
    title: 'One newsroom, ',
    titleHighlight: 'straight answers.',
    subtitle:
      'Journalists, researchers and partners can reach the group communications office directly \u2014 we respond with verified information, not holding statements.',
    image: U('photo-1581094794329-c8112a89af12', 1400),
    points: [
      'Interview requests answered within one working day',
      'High-resolution site and project imagery available on request',
      'Field visits arranged for accredited media',
      'Statements issued only by the group communications office',
    ],
    stats: [
      { value: '24h', label: 'Press Response' },
      { value: '1', label: 'Spokesperson' },
      { value: '100', label: 'Verified Statements', suffix: '%' },
    ],
  },
  cta: {
    title: 'Stay close to ',
    titleHighlight: 'what we build next.',
    body:
      'For announcements, partnership news or a story you think we should tell \u2014 the newsroom desk is open.',
    ctaLabel: 'Contact the newsroom',
    image: U('photo-1477959858617-67f85cf4f1df', 2000),
  },
  contact: {
    email: 'info@rahamgroupcoltd.com',
    phone: '+211 927 027 056',
    address: 'City Mall, Juba, South Sudan',
  },
};

const DATA_DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DATA_DIR, 'news.json');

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

export async function getNewsContent(): Promise<NewsContent> {
  try {
    const raw = await readFile(FILE, 'utf8');
    return mergeDeep(DEFAULT_NEWS, JSON.parse(raw)) as NewsContent;
  } catch {
    return DEFAULT_NEWS;
  }
}

export async function saveNewsContent(input: unknown): Promise<NewsContent> {
  const merged = mergeDeep(DEFAULT_NEWS, input) as NewsContent;
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await writeFile(tmp, JSON.stringify(merged, null, 2), 'utf8');
  await rename(tmp, FILE);
  revalidatePath('/news');
  return merged;
}