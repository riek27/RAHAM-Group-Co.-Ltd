// app/layout.tsx
import type { Metadata, Viewport } from 'next';
import { unstable_noStore as noStore } from 'next/cache';
import './globals.css';
import ClientLayout from '@/components/layout/ClientLayout';
import Scripts from '@/components/layout/Scripts';
import { warmup } from '@/lib/db';
import { getSiteSettings } from '@/lib/settings';
import { DEFAULT_SETTINGS } from '@/lib/settings-defaults';
import type { SiteSettings } from '@/lib/settings-defaults';

declare global {
  var _rahamWarmedUp: boolean | undefined;
}

if (typeof window === 'undefined' && !global._rahamWarmedUp) {
  global._rahamWarmedUp = true;
  warmup().catch(() => { /* pre-warm is best-effort */ });
}

const SITE_URL = 'https://www.rahamgroupcoltd.com';

async function loadSettings(): Promise<SiteSettings> {
  // Disable route-level caching so admin edits are visible on the next request.
  noStore();

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      getSiteSettings(),
      new Promise<never>((_, reject) => {
        // 8s allows for Neon cold starts (typical 3–5s, up to ~15s worst case)
        // without hanging the page forever.
        timer = setTimeout(() => reject(new Error('settings-timeout')), 8000);
      }),
    ]);
  } catch {
    return DEFAULT_SETTINGS;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'RAHAM Group Co. Ltd | Engineering and Construction Holding Company, Juba, South Sudan',
    template: '%s | RAHAM Group Co. Ltd',
  },
  description:
    'RAHAM Group Co. Ltd is an engineering and construction holding company headquartered in Juba, South Sudan, with diversified operations across engineering, humanitarian supply and logistics, general trading, agriculture and mining in South Sudan and East Africa.',
  alternates: { canonical: `${SITE_URL}/` },
  applicationName: 'RAHAM Group Co. Ltd',
  authors: [{ name: 'RAHAM Group Co. Ltd', url: SITE_URL }],
  creator: 'RAHAM Group Co. Ltd',
  publisher: 'RAHAM Group Co. Ltd',
  category: 'Engineering and Construction',
  keywords: [
    'RAHAM Group',
    'engineering South Sudan',
    'construction Juba',
    'Ayiikos Engineering',
    'Alubol Mining',
    'Hiba General Trading',
    'Mocha Enterprises',
    'Rabbai Agro',
    'humanitarian logistics South Sudan',
    'gold mining South Sudan',
    'East Africa holding company',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'RAHAM Group Co. Ltd | Engineering and Construction Holding Company, Juba, South Sudan',
    description:
      'An engineering and construction holding company based in Juba, South Sudan — delivering projects across engineering, humanitarian logistics, general trading, agriculture and mining in South Sudan and East Africa.',
    type: 'website',
    url: `${SITE_URL}/`,
    siteName: 'RAHAM Group Co. Ltd',
    locale: 'en_US',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'RAHAM Group Co. Ltd — Engineering and Construction in South Sudan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RAHAM Group Co. Ltd | Engineering and Construction Holding Company, Juba, South Sudan',
    description:
      'An engineering and construction holding company based in Juba, South Sudan — delivering projects across South Sudan and East Africa.',
    images: ['https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0F2A4A' },
    { media: '(prefers-color-scheme: dark)', color: '#0F2A4A' },
  ],
};

/* ─────────── Safe dynamic helpers for JSON-LD ─────────── */

type AnySettings = Record<string, any>;

function asString(v: unknown): string {
  return typeof v === 'string' ? v.trim() : '';
}

function absUrl(url: string): string {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  return `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

function digitsOnly(v: string): string {
  return v.replace(/[^\d+]/g, '');
}

function buildOrganizationSchema(settings: SiteSettings) {
  const s = settings as unknown as AnySettings;

  /* Brand identity */
  const brandName = asString(s?.brand?.name) || 'RAHAM Group';
  const brandFullName = /co\.?\s*ltd/i.test(brandName) ? brandName : `${brandName} Co. Ltd`;
  const brandShort = asString(s?.brand?.shortName) || brandName;
  const brandTagline = asString(s?.brand?.tagline);
  const brandDesc =
    asString(s?.brand?.description) ||
    'RAHAM Group Co. Ltd is an engineering and construction holding company headquartered in Juba, South Sudan, with diversified operations across engineering, humanitarian logistics, general trading, agriculture and mining in South Sudan and East Africa.';
  const brandSlogan = brandTagline || 'Building Tomorrow, Together.';

  /* Logo (brand.logo → /icon.jpg fallback) */
  const rawLogo = asString(s?.brand?.logo);
  const logoUrl = rawLogo ? absUrl(rawLogo) : `${SITE_URL}/icon.jpg`;

  /* Email priority: footer.email → topbar.email → brand.profileEmail → default */
  const email =
    asString(s?.footer?.email) ||
    asString(s?.topbar?.email) ||
    asString(s?.brand?.profileEmail) ||
    'info@rahamgroupcoltd.com';

  /* Phones: topbar.phone + all footer.offices[].phones */
  const phoneSet = new Set<string>();
  const topPhone = digitsOnly(asString(s?.topbar?.phone));
  if (topPhone && topPhone.length >= 7) phoneSet.add(topPhone);

  const offices: AnySettings[] = Array.isArray(s?.footer?.offices) ? s.footer.offices : [];
  for (const o of offices) {
    if (Array.isArray(o?.phones)) {
      for (const p of o.phones) {
        const ph = digitsOnly(asString(p));
        if (ph && ph.length >= 7) phoneSet.add(ph);
      }
    }
  }
  if (phoneSet.size === 0) {
    phoneSet.add('+211927027056');
    phoneSet.add('+211988111520');
  }
  const phones = Array.from(phoneSet);

  /* Primary address — HQ (Juba) if found, else first office */
  const hq = offices.find((o) => /juba/i.test(asString(o?.city))) || offices[0];
  const hqAddress = {
    '@type': 'PostalAddress',
    streetAddress: asString(hq?.address) || 'City Mall, Airport Road',
    addressLocality: asString(hq?.city) || 'Juba',
    addressRegion: 'Central Equatoria',
    addressCountry: 'SS',
  };

  /* Social profiles (from settings.socials.items[].href) */
  const socials: AnySettings[] = Array.isArray(s?.socials?.items) ? s.socials.items : [];
  const sameAs = socials
    .map((x) => asString(x?.href))
    .filter((u) => /^https?:\/\//i.test(u));

  /* Subsidiaries — prefer admin-configured settings.subsidiaries.items */
  const subItems: AnySettings[] = Array.isArray(s?.subsidiaries?.items) ? s.subsidiaries.items : [];
  const subOrganizations = subItems.length
    ? subItems.map((sub) => {
        const label = asString(sub?.label) || 'RAHAM Subsidiary';
        const href = asString(sub?.href);
        const subEmail = asString(sub?.email);
        return {
          '@type': 'Organization',
          name: label,
          ...(href ? { url: absUrl(href) } : {}),
          ...(subEmail ? { email: subEmail } : {}),
          parentOrganization: { '@id': `${SITE_URL}/#organization` },
        };
      })
    : [
        { '@type': 'Organization', name: 'Ayiikos Engineering Co. Ltd', url: `${SITE_URL}/subsidiaries/ayiikos-engineering` },
        { '@type': 'Organization', name: 'Hiba General Trading Co. Ltd', url: `${SITE_URL}/subsidiaries/hiba-general-trading` },
        { '@type': 'Organization', name: 'Mocha Enterprises Co. Ltd', url: `${SITE_URL}/subsidiaries/mocha-enterprises` },
        { '@type': 'Organization', name: 'Rabbai Agro Co. Ltd', url: `${SITE_URL}/subsidiaries/rabbai-agro` },
        { '@type': 'Organization', name: 'Alubol Mining & Investment Co. Ltd', url: `${SITE_URL}/subsidiaries/alubol-mining` },
      ];

  /* Contact points — one per phone */
  const contactPoints = phones.map((tel, i) => ({
    '@type': 'ContactPoint',
    telephone: tel,
    contactType: i === 0 ? 'customer service' : 'sales',
    email,
    areaServed: ['SS', 'KE', 'UG', 'RW'],
    availableLanguage: ['English', 'Arabic'],
  }));

  /* Alternate names (no duplication) */
  const altNames = new Set<string>();
  if (brandShort && brandShort !== brandName) altNames.add(brandShort);
  if (!/raham group/i.test(brandName)) altNames.add('RAHAM Group');

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: brandFullName,
    legalName: brandFullName,
    ...(altNames.size ? { alternateName: Array.from(altNames) } : {}),
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: logoUrl },
    image: logoUrl,
    description: brandDesc,
    slogan: brandSlogan,
    email,
    telephone: phones,
    address: hqAddress,
    areaServed: ['South Sudan', 'Kenya', 'Uganda', 'Rwanda', 'East Africa'],
    knowsAbout: [
      'Engineering and Construction',
      'Humanitarian Supply and Logistics',
      'General Trading and Import Export',
      'Agriculture and Food Security',
      'Mining and Investment',
      'Project Management',
    ],
    contactPoint: contactPoints,
    ...(sameAs.length ? { sameAs } : {}),
    subOrganization: subOrganizations,
  };
}

function buildWebSiteSchema(settings: SiteSettings) {
  const s = settings as unknown as AnySettings;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: asString(s?.brand?.name) || 'RAHAM Group',
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await loadSettings();
  const organizationSchema = buildOrganizationSchema(settings);
  const websiteSchema = buildWebSiteSchema(settings);

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
          rel="stylesheet"
        />
        <script src="https://unpkg.com/lucide@latest" async />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="bg-white text-gray-700 antialiased">
        <ClientLayout settings={settings}>{children}</ClientLayout>
        <Scripts />
      </body>
    </html>
  );
}