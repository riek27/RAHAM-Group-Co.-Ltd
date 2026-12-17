// components/admin/projects/schema.ts
import type { Field } from '@/components/admin/ui';

type Section = { key: string; label: string; icon: string; fields: Field[] };

const t = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'text', hint });
const a = (key: string, label: string, rows = 3): Field => ({ key, label, type: 'area', rows });
const img = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'image', hint });

const statList = (key: string, label: string): Field => ({
  key, label, type: 'list', titleKey: 'label', itemLabel: 'Stat',
  newItem: { value: '0', label: 'Metric' },
  fields: [t('value', 'Value'), t('label', 'Label'), t('suffix', 'Suffix (optional)')],
});

const sector = (key: string, label: string, icon: string, iconHint: string): Section => ({
  key, label, icon,
  fields: [
    t('icon', 'Sector icon (Lucide name)', iconHint),
    t('label', 'Eyebrow label / sector name'),
    t('title', 'Title — part 1'),
    t('titleHighlight', 'Title — gold part'),
    a('subtitle', 'Sector subtitle', 2),
    t('watermark', 'Background watermark word', 'e.g. WORKS, RELIEF, HARVEST, GOLD'),
    { key: 'items', label: 'Projects', type: 'list', titleKey: 'title', itemLabel: 'Project',
      newItem: {
        title: 'New project', client: '', location: '', year: '2026',
        status: 'In development', progress: '0', desc: '', image: '',
        points: [], tags: [], stats: [],
      },
      fields: [
        t('title', 'Project title'),
        t('client', 'Client / programme', 'Shown as the small gold eyebrow above the title.'),
        t('location', 'Location', 'Shown over the image with a map pin.'),
        t('year', 'Year', 'e.g. 2024'),
        t('status', 'Status', 'Completed → green · Ongoing → amber pulse · anything else → blue.'),
        t('progress', 'Delivery progress (0–100)', 'Number only — drives the progress bar.'),
        a('desc', 'Description', 3),
        img('image', 'Project image', '1200 × 900 px recommended.'),
        { key: 'points', label: 'Scope highlights — one per line', type: 'lines', rows: 4 },
        { key: 'tags', label: 'Tags', type: 'tags' },
        statList('stats', 'Project metrics'),
      ] },
  ],
});

export const PROJECTS_SECTIONS: Section[] = [
  {
    key: 'hero', label: 'Hero', icon: 'fas fa-image',
    fields: [
      t('badge', 'Eyebrow badge'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      t('subtitle', 'Subtitle line'),
      a('intro', 'Intro paragraph', 3),
      img('image', 'Hero image', '2000 × 1200 px recommended. Construction, site or infrastructure imagery works best.'),
      statList('stats', 'Hero stats'),
      t('ctaPrimary', 'Primary button label'),
      t('ctaSecondary', 'Secondary button label'),
    ],
  },
  sector('engineering', 'Engineering & Construction', 'fas fa-hard-hat', 'e.g. hard-hat, route, building-2, fuel'),
  sector('humanitarian', 'Humanitarian & Logistics', 'fas fa-hands-helping', 'e.g. life-buoy, heart-handshake, warehouse, truck'),
  sector('agriculture', 'Agriculture & Food Security', 'fas fa-seedling', 'e.g. wheat, sprout, beef, factory'),
  sector('mining', 'Mining & Investment', 'fas fa-gem', 'e.g. gem, hammer, coins, handshake'),
  {
    key: 'impact', label: 'Delivery Record', icon: 'fas fa-chart-line',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      img('image', 'Background image for record band', '1400 px wide recommended.'),
      statList('stats', 'Record stats'),
      { key: 'points', label: 'Commitments — one per line', type: 'lines', rows: 4 },
    ],
  },
  {
    key: 'cta', label: 'Closing CTA', icon: 'fas fa-paper-plane',
    fields: [
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('body', 'Body', 3),
      t('ctaLabel', 'Button label'),
      img('image', 'Background image'),
    ],
  },
  {
    key: 'contact', label: 'Contact', icon: 'fas fa-envelope',
    fields: [
      t('email', 'Email address'),
      t('phone', 'Phone number'),
      t('address', 'Head office address'),
    ],
  },
];