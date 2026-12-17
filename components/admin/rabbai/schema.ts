// components/admin/rabbai/schema.ts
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

const division = (key: string, label: string, icon: string, iconHint: string): Section => ({
  key, label, icon,
  fields: [
    t('icon', 'Division icon (Lucide name)', iconHint),
    t('title', 'Division title'),
    a('desc', 'Division description', 2),
    img('image', 'Division image', '1200 × 800 px recommended.'),
    { key: 'items', label: 'Activities', type: 'list', titleKey: 'title', itemLabel: 'Activity',
      newItem: { icon: 'sprout', title: 'New activity', desc: '' },
      fields: [
        t('icon', 'Icon (Lucide name)', iconHint),
        t('title', 'Title'),
        a('desc', 'Description', 2),
      ] },
  ],
});

export const RABBAI_SECTIONS: Section[] = [
  {
    key: 'hero', label: 'Hero', icon: 'fas fa-image',
    fields: [
      t('badge', 'Eyebrow badge'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      t('subtitle', 'Subtitle line'),
      a('intro', 'Intro paragraph', 3),
      img('image', 'Hero image', '2000 × 1200 px recommended. Golden fields, farms or harvest imagery works best.'),
      statList('stats', 'Hero stats'),
      t('ctaPrimary', 'Primary button label'),
      t('ctaSecondary', 'Secondary button label'),
    ],
  },
  {
    key: 'about', label: 'About', icon: 'fas fa-building',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('body1', 'First paragraph', 3),
      a('body2', 'Second paragraph', 3),
      a('body3', 'Third paragraph', 3),
      img('image', 'About image'),
      { key: 'checks', label: 'Checklist', type: 'lines', rows: 6 },
    ],
  },
  {
    key: 'divisions', label: 'Divisions Header', icon: 'fas fa-layer-group',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
    ],
  },
  division('crops', 'Crop Production', 'fas fa-seedling', 'e.g. wheat, carrot, coins, leaf, sprout'),
  division('livestock', 'Livestock & Poultry', 'fas fa-paw', 'e.g. beef, egg, paw-print, stethoscope'),
  division('processing', 'Agro-Processing', 'fas fa-industry', 'e.g. cog, milk, package, sparkles, factory'),
  {
    key: 'valueChain', label: 'Value Chain', icon: 'fas fa-link',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      img('image', 'Background image for value-chain band', '1400 px wide recommended.'),
      { key: 'steps', label: 'Chain stages', type: 'list', titleKey: 'title', itemLabel: 'Stage',
        newItem: { num: '01', title: 'New stage', tag: '', desc: '', icon: 'sprout' },
        fields: [
          t('num', 'Stage number', 'e.g. 01, 02, 03'),
          t('title', 'Title'),
          t('tag', 'Tagline (gold line)'),
          a('desc', 'Description', 2),
          t('icon', 'Icon (Lucide name)', 'e.g. sprout, warehouse, factory, truck'),
        ] },
      statList('stats', 'Value-chain stats'),
    ],
  },
  {
    key: 'sustainability', label: 'Sustainability', icon: 'fas fa-leaf',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Lead paragraph', 2),
      a('body', 'Closing paragraph', 3),
      img('image', 'Featured image', '1400 × 900 px recommended.'),
      { key: 'checks', label: 'Commitments', type: 'lines', rows: 5 },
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
      t('phone', 'Primary phone number'),
      t('phone2', 'Secondary phone number', 'Leave empty to hide it on the page.'),
      t('address', 'Head office address'),
    ],
  },
];