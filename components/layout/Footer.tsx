// components/layout/Footer.tsx
import Link from 'next/link';
import { DEFAULT_SETTINGS } from '@/lib/settings-defaults';
import type { SiteSettings } from '@/lib/settings-defaults';
import SocialIcon from './SocialIcon';

const telHref = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`;

/* ---------- Defensive merge helpers (same as Header) ---------- */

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

export default function Footer({ settings }: { settings?: SiteSettings }) {
  const s = mergeSettings(settings);
  const { brand, subsidiaries, socials, footer } = s;
  const year = new Date().getFullYear();
  const footerLogo = brand.logoDark || brand.logo;
  const subs = subsidiaries.items;
  const socialItems = socials.items.filter((x) => x.href);

  return (
    <footer id="site-footer" className="bg-dark text-white relative overflow-hidden grain">
      <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-secondaryDark via-secondary to-secondaryDark z-10" aria-hidden="true" />
      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] bg-secondary/[0.05] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <span className="absolute -bottom-12 right-0 font-heading font-bold text-[200px] leading-none text-white/[0.02] select-none pointer-events-none hidden lg:block" aria-hidden="true">{footer.watermark}</span>
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/#home" className="flex items-center gap-3 mb-5 group w-fit">
              {footerLogo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={footerLogo} alt={brand.logoAlt} className="h-11 w-auto object-contain" />
              ) : (
                <span className="w-11 h-11 bg-secondary rounded-xl flex items-center justify-center group-hover:bg-white transition-colors shadow-lg">
                  <i data-lucide="landmark" className="w-6 h-6 text-primary" />
                </span>
              )}
              <span>
                <span className="font-heading font-bold text-xl block leading-tight">{brand.name} <span className="text-secondary">{brand.nameAccent}</span></span>
                <span className="block text-[9px] uppercase tracking-[0.3em] text-gray-500 mt-0.5">{brand.tagline}</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-xs">{brand.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {brand.chips.filter(Boolean).map((chip, i) => (
                <span key={i} className="text-[10px] uppercase tracking-wider bg-white/5 border border-white/10 text-gray-400 px-2.5 py-1 rounded-full">{chip}</span>
              ))}
            </div>
            {socialItems.length > 0 && (
              <div className="flex gap-2.5 mb-6">
                {socialItems.map((soc, i) => (
                  <a key={i} href={soc.href} target="_blank" rel="noopener noreferrer" aria-label={soc.platform} title={soc.platform}
                    className="ft-social w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-secondary hover:border-secondary hover:text-primary">
                    <SocialIcon platform={soc.platform} className={soc.platform === 'x' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
                  </a>
                ))}
              </div>
            )}
            <a href={`mailto:${brand.profileEmail}?subject=${encodeURIComponent(brand.profileSubject)}`}
              className="inline-flex items-center gap-2 border border-secondary/40 text-secondary hover:bg-secondary hover:text-primary text-xs font-bold px-4 py-2.5 rounded-lg transition-all">
              <i data-lucide="file-text" className="w-3.5 h-3.5" /> {brand.profileLabel}
            </a>
          </div>

          {/* Quick Links + Legal */}
          <div className="lg:col-span-2">
            <h4 className="font-bold mb-5 text-sm uppercase tracking-[0.15em] text-white flex items-center gap-2"><span className="w-4 h-px bg-secondary" />Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {footer.quickLinks.map((l) => (
                <li key={l.href + l.label}><Link href={l.href} className="ft-link">{l.label}</Link></li>
              ))}
            </ul>
            <h4 className="font-bold mt-7 mb-4 text-sm uppercase tracking-[0.15em] text-white flex items-center gap-2"><span className="w-4 h-px bg-secondary" />Legal</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {footer.legalLinks.map((l) => (
                <li key={l.href + l.label}><Link href={l.href} className="ft-link">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Subsidiaries */}
          <div className="lg:col-span-3">
            <h4 className="font-bold mb-5 text-sm uppercase tracking-[0.15em] text-white flex items-center gap-2"><span className="w-4 h-px bg-secondary" />Our Subsidiaries</h4>
            <ul className="space-y-2.5">
              {subs.map((sub) => (
                <li key={sub.href}>
                  <Link href={sub.href} className="flex items-center gap-2.5 group/sub text-gray-400 hover:text-secondary transition-colors">
                    <span className="w-6 h-6 rounded-md bg-white/5 border border-white/10 text-secondary text-[10px] font-heading font-bold flex items-center justify-center group-hover/sub:bg-secondary group-hover/sub:text-primary group-hover/sub:border-secondary transition-all">{sub.letter}</span>
                    <span className="text-sm group-hover/sub:translate-x-0.5 transition-transform">{sub.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-bold mt-7 mb-3 text-xs uppercase tracking-[0.15em] text-gray-300 flex items-center gap-2"><span className="w-4 h-px bg-secondary" />Subsidiary Contacts</h4>
            <ul className="space-y-1.5 text-xs text-gray-500">
              {subs.filter((sub) => sub.email).map((sub) => (
                <li key={sub.email}>
                  <a href={`mailto:${sub.email}`} className="flex items-center gap-1.5 hover:text-secondary transition-colors break-all">
                    <i data-lucide="mail" className="w-3 h-3 text-secondary/60 shrink-0" />{sub.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-bold mb-5 text-sm uppercase tracking-[0.15em] text-white flex items-center gap-2"><span className="w-4 h-px bg-secondary" />Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {footer.offices.map((o, i) => (
                <li key={i} className="flex gap-2.5">
                  <i data-lucide="map-pin" className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>
                    <span className="block text-white/90 font-semibold text-xs uppercase tracking-wider mb-0.5">{o.city} <span aria-hidden="true">{o.flag}</span></span>
                    {o.address && <>{o.address}<br /></>}
                    {o.phones.filter(Boolean).map((p, x) => (
                      <span key={x}>
                        {x > 0 && ' · '}
                        <a href={telHref(p)} className="hover:text-secondary transition-colors">{p}</a>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
              <li className="flex gap-2.5">
                <i data-lucide="mail" className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <a href={`mailto:${footer.email}`} className="hover:text-secondary transition-colors break-all">{footer.email}</a>
              </li>
              <li className="flex gap-2.5">
                <i data-lucide="clock" className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>{footer.hours}</span>
              </li>
            </ul>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(footer.directionsQuery)}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-secondary text-xs font-semibold mt-5 hover:gap-2.5 transition-all">
              {footer.directionsLabel} <i data-lucide="arrow-up-right" className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent mt-12 mb-6" aria-hidden="true" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs">
          <span>© {year} {footer.copyright}</span>
          <span className="font-heading italic text-secondary/80 text-sm hidden md:block">{brand.tagline}.</span>
          <div className="flex items-center gap-4">
            {footer.bottomLinks.map((l) => (
              <Link key={l.href + l.label} href={l.href} className="hover:text-secondary transition-colors">{l.label}</Link>
            ))}
            <Link href="/#home" aria-label="Back to top"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-gray-400 hover:bg-secondary hover:border-secondary hover:text-primary hover:-translate-y-1 transition-all">
              <i data-lucide="arrow-up" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}