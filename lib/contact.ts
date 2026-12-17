// lib/contact.ts
import { mkdir, readFile, writeFile, rename } from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';

export type Stat = { value: string; label: string; suffix?: string };
export type Office = {
  city: string;
  country: string;
  flag: string;
  role: string;
  address: string;
  hours: string;
  note: string;
  phones: string[];
  emails: string[];
  mapQuery: string;
};
export type DirectoryLine = { icon: string; title: string; desc: string; email: string };
export type FaqItem = { q: string; a: string };

export type ContactContent = {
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
  offices: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: Office[];
  };
  visit: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    embedUrl: string;
    mapTitle: string;
    points: string[];
  };
  form: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    accessKey: string;
    subject: string;
    noticeNoKey: string;
    successTitle: string;
    successBody: string;
    sectors: string[];
    budgets: string[];
    timelines: string[];
  };
  directory: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: DirectoryLine[];
  };
  faq: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: FaqItem[];
  };
  cta: {
    title: string;
    titleHighlight: string;
    body: string;
    image: string;
    email: string;
    phone: string;
    phone2: string;
    address: string;
  };
};

const U = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const DEFAULT_CONTACT: ContactContent = {
  hero: {
    badge: 'RAHAM Group · Contact',
    title: 'Let\u2019s talk ',
    titleHighlight: 'about what you need.',
    subtitle: 'one team · three cities · every sector',
    intro:
      'Whether it\u2019s a construction brief, a relief supply chain, a farm programme or a mining mandate \u2014 reach the right desk directly, or send one quote request and we\u2019ll route it internally.',
    image: U('photo-1521791136064-7986c2920216', 2000),
    stats: [
      { value: '3', label: 'Offices' },
      { value: '3', label: 'Countries' },
      { value: '24h', label: 'Response Time' },
      { value: '6', label: 'Days a Week' },
    ],
    ctaPrimary: 'Request a quote',
    ctaSecondary: 'Call us now',
  },
  offices: {
    label: 'Our Offices',
    title: 'Reach us ',
    titleHighlight: 'in every city we operate.',
    subtitle: 'Every line below rings a real desk \u2014 tap a number to call, tap an address for directions.',
    items: [
      {
        city: 'Juba',
        country: 'South Sudan',
        flag: '🇸🇸',
        role: 'Head Office',
        address: 'City Mall, Airport Road, Juba, South Sudan',
        hours: 'Mon\u2013Sat · 8:00 \u2013 18:00',
        note: 'All subsidiary desks are coordinated from this office.',
        phones: ['Main line: +211 927 027 056', 'Second line: +211 988 111 520'],
        emails: ['info@rahamgroupcoltd.com'],
        mapQuery: 'City Mall, Juba, South Sudan',
      },
      {
        city: 'Nairobi',
        country: 'Kenya',
        flag: '🇰🇪',
        role: 'Trade & Logistics Desk',
        address: 'Nairobi, Kenya \u2014 regional coordination',
        hours: 'Mon\u2013Fri · 9:00 \u2013 17:00 (EAT)',
        note: 'Northern-corridor shipments and supplier meetings.',
        phones: ['Via Juba HQ: +211 927 027 056'],
        emails: ['info-mocha@rahamgroupcoltd.com'],
        mapQuery: 'Nairobi, Kenya',
      },
      {
        city: 'Kampala',
        country: 'Uganda',
        flag: '🇺🇬',
        role: 'Transit & Clearing Desk',
        address: 'Kampala, Uganda \u2014 corridor transit',
        hours: 'Mon\u2013Fri · 9:00 \u2013 17:00 (EAT)',
        note: 'Customs transit and inland transport handovers.',
        phones: ['Via Juba HQ: +211 988 111 520'],
        emails: ['info-mocha@rahamgroupcoltd.com'],
        mapQuery: 'Kampala, Uganda',
      },
    ],
  },
  visit: {
    label: 'Find Us in Juba',
    title: 'The head office, ',
    titleHighlight: 'on the map.',
    subtitle: 'We\u2019re at City Mall on Airport Road \u2014 the easiest landmark in Juba. Open the live map, get directions, or call ahead for a same-day meeting.',
    embedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=31.5013%2C4.7994%2C31.6413%2C4.9194&layer=mapnik&marker=4.8594%2C31.5713',
    mapTitle: 'City Mall · Airport Road · Juba',
    points: [
      'Bring a valid ID for building access',
      'Ask for RAHAM Group reception at City Mall',
      'Parking available on site',
      'Call ahead for same-day meetings',
    ],
  },
  form: {
    label: 'Request a Quote',
    title: 'Tell us the brief, ',
    titleHighlight: 'get a scoped answer.',
    subtitle: 'One form reaches the right subsidiary team. Expect a routing, a cost view and next steps within one working day.',
    accessKey: '',
    subject: 'New quote request — RAHAM Group website',
    noticeNoKey:
      'Direct delivery is being connected. For now, submitting opens your email app with the whole brief pre-filled \u2014 or use “Copy brief” and send it to info@rahamgroupcoltd.com.',
    successTitle: 'Brief received \u2014 thank you.',
    successBody:
      'Your request is with the RAHAM team. We\u2019ll route it to the right desk and reply within one working day. Urgent? Call the head office directly.',
    sectors: [
      'Engineering & Construction',
      'Humanitarian & Logistics',
      'Agriculture & Food Security',
      'Mining & Investment',
      'Trade & Investment',
      'Other / General',
    ],
    budgets: ['Under $50,000', '$50,000 \u2013 $250,000', '$250,000 \u2013 $1M', 'Over $1M', 'Not sure yet'],
    timelines: ['Urgent (under 1 month)', '1\u20133 months', '3\u20136 months', '6+ months', 'Just exploring'],
  },
  directory: {
    label: 'Direct Lines',
    title: 'Skip the queue, ',
    titleHighlight: 'email the desk you need.',
    subtitle: 'Each subsidiary runs its own inbox \u2014 messages land with the team that will actually do the work.',
    items: [
      { icon: 'building-2', title: 'Group & General', desc: 'Partnerships, media and anything cross-group.', email: 'info@rahamgroupcoltd.com' },
      { icon: 'ship', title: 'Mocha Enterprises', desc: 'Import/export, trade lanes and customs.', email: 'info-mocha@rahamgroupcoltd.com' },
      { icon: 'sprout', title: 'Rabbai Agro', desc: 'Farming, livestock and agro-processing.', email: 'info-rabbai@rahamgroupcoltd.com' },
      { icon: 'gem', title: 'Alubol Mining', desc: 'Gold trading, equipment and mandates.', email: 'info-alubol@rahamgroupcoltd.com' },
    ],
  },
  faq: {
    label: 'Before You Write',
    title: 'Quick answers, ',
    titleHighlight: 'no waiting.',
    subtitle: 'The four questions every first conversation starts with.',
    items: [
      {
        q: 'How fast will I hear back?',
        a: 'Within one working day. Quote requests are routed to the relevant subsidiary desk the same morning they arrive; urgent briefs flagged in the message are triaged first. If you need an answer today, call the head office \u2014 the phone is always the fastest channel.',
      },
      {
        q: 'Can I visit the office or a project site?',
        a: 'Yes. The head office at City Mall, Airport Road in Juba is open Monday to Saturday, 8:00\u201318:00. Site visits to farms, warehouses or construction works are arranged in advance through the form or by phone \u2014 tell us what you want to see and we\u2019ll schedule it with the site team.',
      },
      {
        q: 'How do I become a verified supplier?',
        a: 'Write to the group inbox with your company profile, product lines and references. Our procurement desk runs supplier vetting \u2014 registration documents, quality certifications and delivery capacity \u2014 and adds approved suppliers to the framework lists used for humanitarian and commercial tenders.',
      },
      {
        q: 'Do you support investment mandates end to end?',
        a: 'Yes \u2014 opportunity identification, market research, due diligence, partnership structuring and regulatory guidance across agriculture, mining, logistics and infrastructure. Start with the quote form, choose “Mining & Investment” or “Trade & Investment”, and describe the mandate size and sector.',
      },
    ],
  },
  cta: {
    title: 'Prefer to ',
    titleHighlight: 'talk it through?',
    body: 'The head office phone is answered six days a week \u2014 call either line and ask for the desk you need.',
    image: U('photo-1504307651254-35680f356dfd', 2000),
    email: 'info@rahamgroupcoltd.com',
    phone: '+211 927 027 056',
    phone2: '+211 988 111 520',
    address: 'City Mall, Airport Road, Juba, South Sudan',
  },
};

const DATA_DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DATA_DIR, 'contact.json');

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

export async function getContactContent(): Promise<ContactContent> {
  try {
    const raw = await readFile(FILE, 'utf8');
    return mergeDeep(DEFAULT_CONTACT, JSON.parse(raw)) as ContactContent;
  } catch {
    return DEFAULT_CONTACT;
  }
}

export async function saveContactContent(input: unknown): Promise<ContactContent> {
  const merged = mergeDeep(DEFAULT_CONTACT, input) as ContactContent;
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await writeFile(tmp, JSON.stringify(merged, null, 2), 'utf8');
  await rename(tmp, FILE);
  revalidatePath('/contact');
  return merged;
}