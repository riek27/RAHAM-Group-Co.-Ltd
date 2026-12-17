// components/admin/settings/schema.ts
import type { Field } from '@/components/admin/ui';

type Section = { key: string; label: string; icon: string; fields: Field[] };

const t = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'text', hint });
const a = (key: string, label: string, rows = 3): Field => ({ key, label, type: 'area', rows });
const img = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'image', hint });

const linkList = (key: string, label: string, hint?: string): Field => ({
  key, label, type: 'list', titleKey: 'label', itemLabel: 'Link',
  newItem: { label: 'New link', href: '/' },
  fields: [t('label', 'Label'), t('href', 'URL / path', hint)],
});

export const SETTINGS_SECTIONS: Section[] = [
  {
    key: 'brand', label: 'Brand & Logo', icon: 'fas fa-copyright',
    fields: [
      img('logo', 'Logo (light backgrounds)', 'PNG or SVG with transparent background, ~240×80 px. Leave empty to keep the icon tile.'),
      img('logoDark', 'Logo (dark footer)', 'Optional light/white version for the footer. Falls back to the main logo when empty.'),
      t('logoAlt', 'Logo alt text'),
      t('name', 'Brand name', 'Footer wordmark, e.g. RAHAM Group'),
      t('nameAccent', 'Brand name accent', 'Gold part, e.g. Co. Ltd'),
      t('shortName', 'Header short name', 'e.g. RAHAM'),
      t('suffix', 'Header suffix line', 'Small caps under the header logo.'),
      t('tagline', 'Tagline', 'Shown under the footer brand and in the bottom bar.'),
      a('description', 'Footer description', 3),
      { key: 'chips', label: 'Footer chips — one per line', type: 'lines', rows: 3 },
      t('profileLabel', 'Profile button label'),
      t('profileEmail', 'Profile request email'),
      t('profileSubject', 'Profile request subject'),
    ],
  },
  {
    key: 'topbar', label: 'Top Bar', icon: 'fas fa-window-maximize',
    fields: [
      t('phone', 'Phone number'),
      t('email', 'Email address'),
      t('locations', 'Locations line', 'e.g. Juba · Kigali · Nairobi'),
    ],
  },
  {
    key: 'nav', label: 'Navigation', icon: 'fas fa-bars',
    fields: [
      linkList('links', 'Menu links (in order)', 'Use #subsidiaries as the URL to place the subsidiaries dropdown at that position.'),
      t('ctaLabel', 'CTA button label'),
      t('ctaHref', 'CTA button URL'),
    ],
  },
  {
    key: 'subsidiaries', label: 'Subsidiaries', icon: 'fas fa-sitemap',
    fields: [
      { key: 'items', label: 'Subsidiary links', type: 'list', titleKey: 'label', itemLabel: 'Subsidiary',
        newItem: { label: 'New subsidiary', letter: 'N', href: '/subsidiaries/', email: '' },
        fields: [
          t('label', 'Name'),
          t('letter', 'Letter badge', 'Single character shown in the tile.'),
          t('href', 'Page URL'),
          t('email', 'Contact email', 'Shown in the footer contact list.'),
        ] },
    ],
  },
  {
    key: 'socials', label: 'Social Links', icon: 'fas fa-share-alt',
    fields: [
      { key: 'items', label: 'Profiles', type: 'list', titleKey: 'platform', itemLabel: 'Profile',
        newItem: { platform: 'linkedin', href: '' },
        fields: [
          t('platform', 'Platform', 'linkedin · facebook · x · youtube · instagram'),
          t('href', 'Profile URL'),
        ] },
    ],
  },
  {
    key: 'footer', label: 'Footer', icon: 'fas fa-shoe-prints',
    fields: [
      linkList('quickLinks', 'Quick links'),
      linkList('legalLinks', 'Legal links (column)'),
      linkList('bottomLinks', 'Bottom-bar links'),
      { key: 'offices', label: 'Office contacts', type: 'list', titleKey: 'city', itemLabel: 'Office',
        newItem: { city: 'New city', flag: '🏳️', address: '', phones: [] },
        fields: [
          t('city', 'City / label'),
          t('flag', 'Flag emoji'),
          t('address', 'Address line', 'Optional — leave empty for phone-only offices.'),
          { key: 'phones', label: 'Phone numbers — one per line', type: 'lines', rows: 2 },
        ] },
      t('email', 'Footer email'),
      t('hours', 'Opening hours line'),
      t('directionsLabel', 'Directions link label'),
      t('directionsQuery', 'Directions map query'),
      t('copyright', 'Copyright text', 'Year is added automatically in front.'),
      t('watermark', 'Giant background word'),
    ],
  },
];