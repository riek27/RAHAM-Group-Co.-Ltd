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
  metadataBase: new URL('https://www.rahamgroupcoltd.com'),
  title: {
    default: 'RAHAM Group Co. Ltd | South Sudan & East Africa',
    template: '%s | RAHAM Group Co. Ltd',
  },
  description:
    'RAHAM Group Co. Ltd is a diversified African holding group with operations across engineering, humanitarian supply, import/export, agriculture and mining in South Sudan and East Africa.',
  alternates: { canonical: 'https://www.rahamgroupcoltd.com/' },
  openGraph: {
    title: 'RAHAM Group Co. Ltd',
    description:
      'A diversified African holding group with operations across South Sudan and East Africa.',
    type: 'website',
    url: 'https://www.rahamgroupcoltd.com/',
    images: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await loadSettings();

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
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'RAHAM Group Co. Ltd',
              url: 'https://www.rahamgroupcoltd.com',
              email: 'info@rahamgroupcoltd.com',
              slogan: 'Building Tomorrow, Together.',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'City Mall',
                addressLocality: 'Juba',
                addressCountry: 'SS',
              },
              telephone: ['+211927027056', '+211988111520'],
              areaServed: ['South Sudan', 'Kenya', 'Rwanda', 'East Africa'],
              subOrganization: [
                { '@type': 'Organization', name: 'Ayiikos Engineering Co. Ltd' },
                { '@type': 'Organization', name: 'Hiba General Trading Co. Ltd' },
                { '@type': 'Organization', name: 'Mocha Enterprises Co. Ltd' },
                { '@type': 'Organization', name: 'Rabbai Agro Co. Ltd' },
                { '@type': 'Organization', name: 'Alubol Mining & Investment Co. Ltd' },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-white text-gray-700 antialiased">
        <ClientLayout settings={settings}>{children}</ClientLayout>
        <Scripts />
      </body>
    </html>
  );
}