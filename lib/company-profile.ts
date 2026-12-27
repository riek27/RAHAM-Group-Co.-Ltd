import { revalidatePath } from 'next/cache';
import { getPage, savePage } from './db';

export type Stat = { value: string; label: string; suffix?: string };

export type Capability = {
  icon: string;
  title: string;
  desc: string;
  metric?: string;
};

export type ProfileDocument = {
  title: string;
  description: string;
  category: string;
  date: string;
  file: string;
};

export type CompanyProfileContent = {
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
  overview: {
    label: string;
    title: string;
    titleHighlight: string;
    body1: string;
    body2: string;
    body3: string;
    image: string;
    checks: string[];
    facts: Stat[];
  };
  capabilities: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: Capability[];
  };
  documents: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: ProfileDocument[];
  };
  cta: {
    title: string;
    titleHighlight: string;
    body: string;
    image: string;
    email: string;
    phone: string;
    address: string;
  };
};

export const DEFAULT_COMPANY_PROFILE: CompanyProfileContent = {
  hero: {
    badge: 'Company Profile',
    title: 'RAHAM Group ',
    titleHighlight: 'Company Profile',
    subtitle: '',
    intro: '',
    image: '',
    stats: [],
    ctaPrimary: 'Download Company Profile',
    ctaSecondary: 'View documents',
  },
  overview: {
    label: 'Overview',
    title: 'Who we are ',
    titleHighlight: '',
    body1: '',
    body2: '',
    body3: '',
    image: '',
    checks: [],
    facts: [],
  },
  capabilities: {
    label: 'Capabilities',
    title: 'What we deliver ',
    titleHighlight: '',
    subtitle: '',
    items: [],
  },
  documents: {
    label: 'Downloads',
    title: 'Company documents ',
    titleHighlight: 'and brochures',
    subtitle: 'Download our official company profile, capability statements and subsidiary brochures.',
    items: [],
  },
  cta: {
    title: 'Need more information? ',
    titleHighlight: 'Contact us.',
    body: '',
    image: '',
    email: 'info@rahamgroupcoltd.com',
    phone: '+211 927 027 056',
    address: 'City Mall, Airport Road, Juba, South Sudan',
  },
};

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

export async function getCompanyProfileContent(): Promise<CompanyProfileContent> {
  try {
    const saved = await getPage('company-profile');
    if (saved && typeof saved === 'object') {
      return mergeDeep(DEFAULT_COMPANY_PROFILE, saved) as CompanyProfileContent;
    }
    return DEFAULT_COMPANY_PROFILE;
  } catch {
    return DEFAULT_COMPANY_PROFILE;
  }
}

export async function saveCompanyProfileContent(input: unknown): Promise<CompanyProfileContent> {
  const merged = mergeDeep(DEFAULT_COMPANY_PROFILE, input) as CompanyProfileContent;
  await savePage('company-profile', merged);
  try { revalidatePath('/company-profile'); } catch { /* best-effort */ }
  return merged;
}