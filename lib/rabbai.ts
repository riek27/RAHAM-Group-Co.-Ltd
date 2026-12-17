// lib/rabbai.ts
import { mkdir, readFile, writeFile, rename } from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';

export type Stat = { value: string; label: string; suffix?: string };
export type DivisionItem = { icon: string; title: string; desc: string };
export type Division = { icon: string; title: string; desc: string; image: string; items: DivisionItem[] };
export type ChainStep = { num: string; title: string; tag: string; desc: string; icon: string };

export type RabbaiContent = {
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
  divisions: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
  };
  crops: Division;
  livestock: Division;
  processing: Division;
  valueChain: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    image: string;
    steps: ChainStep[];
    stats: Stat[];
  };
  sustainability: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    body: string;
    image: string;
    checks: string[];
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
    address: string;
  };
};

const U = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const DEFAULT_RABBAI: RabbaiContent = {
  hero: {
    badge: 'Rabbai Agro Co. Ltd',
    title: 'Sustainable agriculture & ',
    titleHighlight: 'food security',
    subtitle: 'solutions for South Sudan',
    intro:
      'Rabbai Agro is transforming South Sudan\u2019s agricultural sector through sustainable farming, livestock development and agro-processing \u2014 operating commercial farms while supporting smallholder farmers to strengthen food security and create rural opportunity.',
    image: U('photo-1500382017468-9049fed747ef', 2000),
    stats: [
      { value: '1,200+', label: 'Hectares Cultivated' },
      { value: '850+', label: 'Smallholders Supported' },
      { value: '12', label: 'Crop Varieties' },
      { value: '3', label: 'Operating Divisions' },
    ],
    ctaPrimary: 'Partner with Rabbai',
    ctaSecondary: 'Explore our divisions',
  },
  about: {
    label: 'About Rabbai Agro',
    title: 'Transforming South Sudan\u2019s ',
    titleHighlight: 'agricultural sector.',
    body1:
      'Rabbai Agro Co. Ltd is dedicated to transforming South Sudan\u2019s agricultural sector through sustainable farming practices, livestock development, and agro-processing. We operate commercial farms while supporting smallholder farmers to enhance food security and create economic opportunities.',
    body2:
      'Our integrated approach combines modern agricultural techniques with local knowledge to maximize productivity while preserving environmental resources. We focus on building resilient food systems that can withstand climate challenges and market fluctuations.',
    body3:
      'Through our various agricultural initiatives, we aim to reduce dependency on food imports, create employment opportunities, and contribute to the economic development of rural communities across South Sudan.',
    image: U('photo-1625246333195-78d9c38ad449', 1400),
    checks: [
      'Commercial farms plus smallholder support',
      'Modern techniques combined with local knowledge',
      'Crops, livestock and agro-processing integrated',
      'Climate-resilient, resource-preserving methods',
      'Reducing dependency on food imports',
      'Rural employment and economic opportunity',
    ],
  },
  divisions: {
    label: 'Rabbai Agro Farming',
    title: 'Three divisions, ',
    titleHighlight: 'one integrated food system.',
    subtitle: 'Crop production, livestock and agro-processing working together \u2014 from field to finished product.',
  },
  crops: {
    icon: 'sprout',
    title: 'Crop Production',
    desc: 'Diverse crop cultivation for food security and commercial markets.',
    image: U('photo-1500937386664-56d1dfef3854', 1200),
    items: [
      {
        icon: 'wheat',
        title: 'Staple Food Crops',
        desc: 'Production of sorghum, maize, millet, and cassava to meet local food requirements and reduce import dependency.',
      },
      {
        icon: 'carrot',
        title: 'Horticulture',
        desc: 'Commercial production of vegetables, fruits, and other high-value crops for urban markets and export.',
      },
      {
        icon: 'coins',
        title: 'Cash Crops',
        desc: 'Development of sesame, groundnuts, and other cash crops for domestic consumption and export markets.',
      },
      {
        icon: 'leaf',
        title: 'Seed Multiplication',
        desc: 'Production and distribution of certified seeds to improve crop yields and support smallholder farmers.',
      },
    ],
  },
  livestock: {
    icon: 'beef',
    title: 'Livestock & Poultry',
    desc: 'Commercial livestock operations supplying local markets with quality protein sources.',
    image: U('photo-1570042225831-d98fa7577f1e', 1200),
    items: [
      {
        icon: 'beef',
        title: 'Cattle Rearing',
        desc: 'Commercial cattle farming for meat and dairy production, incorporating modern animal husbandry practices.',
      },
      {
        icon: 'egg',
        title: 'Poultry Production',
        desc: 'Large-scale poultry farming for eggs and meat, supplying local markets with quality protein sources.',
      },
      {
        icon: 'paw-print',
        title: 'Small Ruminants',
        desc: 'Development of goat and sheep farming operations for meat production and breeding stock.',
      },
      {
        icon: 'stethoscope',
        title: 'Animal Health Services',
        desc: 'Veterinary services, vaccination programs, and animal health management for improved livestock productivity.',
      },
    ],
  },
  processing: {
    icon: 'factory',
    title: 'Agro-Processing',
    desc: 'Turning raw agricultural output into shelf-ready, market-quality products.',
    image: U('photo-1550583724-b2692b85b150', 1200),
    items: [
      {
        icon: 'cog',
        title: 'Grain Milling',
        desc: 'Modern milling facilities for processing sorghum, maize, and other grains into flour and other products.',
      },
      {
        icon: 'milk',
        title: 'Dairy Processing',
        desc: 'Processing of fresh milk into pasteurized milk, yogurt, and other dairy products for urban markets.',
      },
      {
        icon: 'package',
        title: 'Food Packaging',
        desc: 'Packaging of agricultural products to extend shelf life and meet market quality standards.',
      },
      {
        icon: 'sparkles',
        title: 'Value Addition',
        desc: 'Development of processed food products to capture more value from agricultural production.',
      },
    ],
  },
  valueChain: {
    label: 'The Rabbai Value Chain',
    title: 'From soil ',
    titleHighlight: 'to shelf.',
    subtitle: 'One integrated chain \u2014 we grow it, aggregate it, process it and deliver it, keeping quality and traceability intact at every stage.',
    image: U('photo-1560493676-04071c5f467b', 1400),
    steps: [
      {
        num: '01',
        title: 'Produce',
        tag: 'Farms & smallholders',
        desc: 'Grains, horticulture and livestock raised on our commercial farms and across our supported smallholder network.',
        icon: 'sprout',
      },
      {
        num: '02',
        title: 'Aggregate',
        tag: 'Collection & storage',
        desc: 'Harvest collection, grading and proper storage that cut post-harvest losses and stabilise year-round supply.',
        icon: 'warehouse',
      },
      {
        num: '03',
        title: 'Process',
        tag: 'Milling & dairy',
        desc: 'Modern milling and dairy lines convert raw produce into flour, pasteurised milk and packaged foods.',
        icon: 'factory',
      },
      {
        num: '04',
        title: 'Deliver',
        tag: 'Markets & institutions',
        desc: 'Quality-checked products distributed to urban markets, institutions and food-security programmes.',
        icon: 'truck',
      },
    ],
    stats: [
      { value: '4', label: 'Integrated Stages' },
      { value: '3', label: 'Divisions Connected' },
      { value: '100', label: 'Traceable Sourcing', suffix: '%' },
    ],
  },
  sustainability: {
    label: 'Sustainable Agriculture',
    title: 'Productivity with ',
    titleHighlight: 'environmental stewardship.',
    subtitle:
      'Rabbai Agro is committed to sustainable agriculture that protects the environment and supports rural communities.',
    body:
      'Our approach balances productivity with environmental stewardship, ensuring long-term sustainability of South Sudan\u2019s agricultural resources.',
    image: U('photo-1416879595882-3373a0480b5b', 1400),
    checks: [
      'Conservation agriculture and soil health management',
      'Efficient water use and irrigation systems',
      'Integrated pest management and reduced chemical inputs',
      'Climate-resilient farming practices',
      'Support for smallholder farmers through training and inputs',
    ],
  },
  cta: {
    title: 'Grow with ',
    titleHighlight: 'Rabbai Agro.',
    body:
      'Whether you need a reliable supply of grain, dairy or poultry, or want to partner on farms, processing and smallholder programmes \u2014 let\u2019s talk.',
    ctaLabel: 'Start a conversation',
    image: U('photo-1500382017468-9049fed747ef', 2000),
  },
  contact: {
    email: 'info-rabbai@rahamgroupcoltd.com',
    phone: '+211 927 027 056',
    phone2: '+211 988 111 520',
    address: 'City Mall, Juba, South Sudan',
  },
};

const DATA_DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DATA_DIR, 'rabbai.json');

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

export async function getRabbaiContent(): Promise<RabbaiContent> {
  try {
    const raw = await readFile(FILE, 'utf8');
    return mergeDeep(DEFAULT_RABBAI, JSON.parse(raw)) as RabbaiContent;
  } catch {
    return DEFAULT_RABBAI;
  }
}

export async function saveRabbaiContent(input: unknown): Promise<RabbaiContent> {
  const merged = mergeDeep(DEFAULT_RABBAI, input) as RabbaiContent;
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await writeFile(tmp, JSON.stringify(merged, null, 2), 'utf8');
  await rename(tmp, FILE);
  revalidatePath('/subsidiaries/rabbai-agro');
  return merged;
}