'use client';
// components/layout/Header.tsx
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { DEFAULT_SETTINGS } from '@/lib/settings-defaults';
import type { SiteSettings } from '@/lib/settings-defaults';
import SocialIcon from './SocialIcon';

const telHref = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`;

/* ---------- Route resolution (prevents hash-only links from dead-ending) ---------- */
const ROUTE_MAP: Record<string, string> = {
  '#home': '/',
  '#about': '/about',
  '#services': '/services',
  '#projects': '/projects',
  '#leadership': '/leadership',
  '#news': '/news',
  '#contact': '/contact',
  // Section anchors reused as nav items map to the page that owns that section
  '#sectors': '/services',
  '#approach': '/services',
  // Home-only sections — no /subsidiaries overview page exists.
  // Individual subsidiaries live at /subsidiaries/[slug] and are supplied
  // via settings.subsidiaries.items[].href (Ayiikos, Hiba, Mocha, Rabbai, Alubol).
  '#subsidiaries': '/#subsidiaries',
  '#capabilities': '/#capabilities',
};

function resolveHref(href?: string): string {
  if (!href) return '/';
  return href.startsWith('#') ? (ROUTE_MAP[href] ?? href) : href;
}

// Exact match only — do NOT treat /subsidiaries/ayiikos-engineering etc. as the dropdown parent
const isSubsidiariesLink = (href?: string): boolean =>
  !!href && (href === '#subsidiaries' || href === '/subsidiaries');

/* ---------- Defensive merge helpers ---------- */

function pick<T extends object>(obj: unknown): Partial<T> {
  if (!obj || typeof obj !== 'object') return {};
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) out[k] = v;
  }
  return out as Partial<T>;
}

function toItems<T>(raw: unknown, fallback: T[]): T[] {
  if (Array.isArray(raw)) return raw as T[];
  if (raw && typeof raw === 'object' && Array.isArray((raw as { items?: unknown }).items)) {
    return (raw as { items: T[] }).items;
  }
  return fallback;
}

function mergeSettings(partial?: SiteSettings | null): SiteSettings {
  const d = DEFAULT_SETTINGS;
  const p = (partial ?? {}) as Partial<SiteSettings> & Record<string, unknown>;
  return {
    ...d,
    ...(partial ?? {}),
    brand:        { ...d.brand,        ...pick<typeof d.brand>(p.brand) },
    topbar:       { ...d.topbar,       ...pick<typeof d.topbar>(p.topbar) },
    nav:          { ...d.nav,          ...pick<typeof d.nav>(p.nav) },
    subsidiaries: { ...d.subsidiaries, items: toItems(p.subsidiaries, d.subsidiaries.items) },
    socials:      { ...d.socials,      items: toItems(p.socials,      d.socials.items) },
    footer:       { ...d.footer,       ...pick<typeof d.footer>(p.footer) },
  } as SiteSettings;
}

/* ---------- Component ---------- */

export default function Header({ settings }: { settings?: SiteSettings }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(false);

  const s = mergeSettings(settings);
  const { brand, topbar, nav, subsidiaries, socials } = s;
  const subs = subsidiaries.items;
  const topSocials = socials.items.filter((x) => x.href).slice(0, 2);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const bar = document.getElementById('scroll-progress');
      if (bar) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
        bar.style.width = `${pct}%`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setMobileSubOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSubOpen(false);
  };

  return (
    <>
      <div id="scroll-progress" className="fixed top-0 left-0 h-[3px] bg-secondary z-[90]" style={{ width: 0 }} />

      <div className="bg-primary text-white/90 text-sm hidden md:block border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex flex-wrap justify-between items-center gap-3">
          <div className="flex flex-wrap items-center gap-6">
            {topbar.phone && (
              <a href={telHref(topbar.phone)} className="flex items-center gap-2 hover:text-secondary transition-colors">
                <i data-lucide="phone" className="w-3.5 h-3.5" /> {topbar.phone}
              </a>
            )}
            {topbar.email && (
              <a href={`mailto:${topbar.email}`} className="flex items-center gap-2 hover:text-secondary transition-colors">
                <i data-lucide="mail" className="w-3.5 h-3.5" /> {topbar.email}
              </a>
            )}
          </div>
          <div className="flex items-center gap-5">
            {topbar.locations && (
              <span className="flex items-center gap-2">
                <i data-lucide="map-pin" className="w-3.5 h-3.5" /> {topbar.locations}
              </span>
            )}
            {topSocials.length > 0 && (
              <div className="flex gap-3 border-l border-white/20 pl-4 items-center">
                {topSocials.map((soc, i) => (
                  <a key={i} href={soc.href} target="_blank" rel="noopener noreferrer" aria-label={soc.platform}
                    className="hover:text-secondary hover:-translate-y-0.5 transition-all">
                    <SocialIcon platform={soc.platform} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <header id="navbar" className={`sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100 transition-all duration-300 ${scrolled ? 'shadow-md' : ''}`}>
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex items-center gap-2 md:gap-3 group">
              {brand.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={brand.logo} alt={brand.logoAlt} className="h-10 md:h-12 w-auto object-contain" />
              ) : (
                <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-xl flex items-center justify-center group-hover:bg-secondary transition-all shadow-md">
                  <i data-lucide="landmark" className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
              )}
              <div>
                <span className="font-heading text-xl md:text-2xl font-bold text-primary tracking-tight">{brand.shortName}</span>
                <span className="block text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-gray-400 -mt-1 font-medium">{brand.suffix}</span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
              {nav.links.map((l, i) =>
                isSubsidiariesLink(l.href) ? (
                  <div key={i} className="relative group dropdown-wrapper">
                    <button type="button" className="dropdown-toggle nav-link relative text-sm font-medium text-gray-700 hover:text-primary flex items-center gap-1" aria-expanded="false" aria-haspopup="true">
                      {l.label} <i data-lucide="chevron-down" className="w-4 h-4 dd-chevron" />
                    </button>
                    <div className="dropdown-content absolute top-full left-1/2 -translate-x-1/2 pt-4 w-72 z-50">
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 py-2 overflow-hidden">
                        {subs.map((sub) => (
                          <Link key={sub.href} href={resolveHref(sub.href)} className="flex items-center gap-3 px-5 py-2.5 text-sm text-gray-600 hover:bg-warm hover:text-primary transition">
                            <span className="w-7 h-7 rounded-md bg-primary text-secondary text-xs font-heading font-bold flex items-center justify-center">{sub.letter}</span>
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link key={i} href={resolveHref(l.href)} className="nav-link relative text-sm font-medium text-gray-700 hover:text-primary transition">{l.label}</Link>
                ),
              )}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <Link href={resolveHref(nav.ctaHref)} className="btn-shine pulse-btn inline-flex items-center gap-2 bg-secondary hover:bg-secondaryDark text-primary text-sm font-bold px-6 py-2.5 rounded-xl transition-all shadow-md">
                <i data-lucide="handshake" className="w-4 h-4" /> {nav.ctaLabel}
              </Link>
            </div>

            <button id="menu-toggle" type="button" className="lg:hidden w-10 h-10 flex items-center justify-center text-primary" aria-label="Open menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}>
              <i data-lucide="menu" className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu fixed top-0 right-0 w-[85%] max-w-sm h-full bg-white shadow-2xl z-[70] p-7 overflow-y-auto ${mobileOpen ? 'open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu">
        <button id="menu-close" type="button" className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-primary" aria-label="Close menu" onClick={closeMobile}>
          <i data-lucide="x" className="w-6 h-6" />
        </button>

        <div className="mt-16 space-y-4">
          {nav.links.map((l, i) =>
            isSubsidiariesLink(l.href) ? (
              <div key={i} className="border-b border-gray-100 pb-2">
                <button type="button" className="mobile-dropdown-toggle flex w-full justify-between items-center text-lg font-medium text-gray-700 py-2" aria-expanded={mobileSubOpen} onClick={() => setMobileSubOpen(!mobileSubOpen)}>
                  <span>{l.label}</span>
                  <i data-lucide="chevron-down" className={`w-5 h-5 dd-chevron ${mobileSubOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className={`pl-4 space-y-2 mt-2 ${mobileSubOpen ? '' : 'hidden'}`}>
                  {subs.map((sub) => (
                    <Link key={sub.href} href={resolveHref(sub.href)} onClick={closeMobile} className="block text-base text-gray-600 mobile-link">{sub.label}</Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={i} href={resolveHref(l.href)} onClick={closeMobile} className="block text-lg font-medium text-gray-700 hover:text-primary mobile-link">{l.label}</Link>
            ),
          )}
        </div>

        <div className="mt-10 space-y-4">
          {topbar.phone && (
            <a href={telHref(topbar.phone)} className="flex items-center gap-3 text-primary font-semibold text-lg">
              <i data-lucide="phone" className="w-5 h-5" /> {topbar.phone}
            </a>
          )}
          <Link href={resolveHref(nav.ctaHref)} onClick={closeMobile} className="mobile-link block w-full text-center bg-secondary text-primary font-bold py-3 rounded-xl">
            {nav.ctaLabel}
          </Link>
        </div>
      </div>

      {mobileOpen && <div id="menu-overlay" className="fixed inset-0 bg-black/40 z-[60]" onClick={closeMobile} />}
    </>
  );
}