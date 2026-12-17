// components/admin/mocha/schema.ts
import type { Field } from '@/components/admin/ui';

const t = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'text', hint });
const a = (key: string, label: string, rows = 3): Field => ({ key, label, type: 'area', rows });
const img = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'image', hint });

export const MOCHA_SECTIONS: { key: string; label: string; icon: string; fields: Field[] }[] = [
  {
    key: 'hero', label: 'Hero', icon: 'fas fa-image',
    fields: [
      t('badge', 'Eyebrow badge'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      t('subtitle', 'Subtitle line'),
      a('intro', 'Intro paragraph', 3),
      img('image', 'Hero image', '2000 × 1200 px recommended. Port, shipping or trade imagery works best.'),
      { key: 'stats', label: 'Hero stats', type: 'list', titleKey: 'label', itemLabel: 'Stat',
        newItem: { value: '0', label: 'Metric' },
        fields: [t('value', 'Value'), t('label', 'Label'), t('suffix', 'Suffix (optional)')] },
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
    key: 'products', label: 'Product Categories', icon: 'fas fa-box',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      { key: 'items', label: 'Product cards', type: 'list', titleKey: 'title', itemLabel: 'Category',
        newItem: { icon: 'box', title: 'New category', desc: '', examples: [], image: '' },
        fields: [
          t('icon', 'Icon (Lucide name)', 'e.g. shopping-bag, factory, truck, wheat'),
          t('title', 'Title'),
          a('desc', 'Description', 2),
          { key: 'examples', label: 'Examples', type: 'lines', rows: 4 },
          img('image', 'Card image'),
        ] },
    ],
  },
  {
    key: 'process', label: 'Import/Export Process', icon: 'fas fa-diagram-project',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      { key: 'items', label: 'Process steps', type: 'list', titleKey: 'title', itemLabel: 'Step',
        newItem: { num: '01', title: 'New step', desc: '', points: [] },
        fields: [
          t('num', 'Step number', 'e.g. 01, 02, 03'),
          t('title', 'Title'),
          a('desc', 'Description', 2),
          { key: 'points', label: 'Key points', type: 'lines', rows: 4 },
        ] },
    ],
  },
  {
    key: 'tradeLanes', label: 'Trade Lanes', icon: 'fas fa-route',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      img('image', 'Background image for lanes section', '1400 px wide recommended.'),
      { key: 'lanes', label: 'Trade lanes', type: 'list', titleKey: 'name', itemLabel: 'Lane',
        newItem: { name: 'New lane', route: 'A → B', desc: '', flag1: '🏳️', flag2: '🏳️' },
        fields: [
          t('name', 'Lane name'),
          t('route', 'Route (e.g. Mombasa → Juba)'),
          a('desc', 'Description', 2),
          t('flag1', 'Origin flag emoji'),
          t('flag2', 'Destination flag emoji'),
        ] },
      { key: 'stats', label: 'Lanes stats', type: 'list', titleKey: 'label', itemLabel: 'Stat',
        newItem: { value: '0', label: 'Metric' },
        fields: [t('value', 'Value'), t('label', 'Label'), t('suffix', 'Suffix (optional)')] },
    ],
  },
  {
    key: 'investment', label: 'Investment', icon: 'fas fa-handshake',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      a('body', 'Intro paragraph', 3),
      img('image', 'Featured image', '1400 × 900 px recommended.'),
      { key: 'items', label: 'Opportunities', type: 'list', titleKey: 'title', itemLabel: 'Opportunity',
        newItem: { icon: 'star', title: 'New opportunity', desc: '', tags: [], image: '' },
        fields: [
          t('icon', 'Icon (Lucide name)', 'e.g. wheat, factory, landmark, hotel'),
          t('title', 'Title'),
          a('desc', 'Description', 3),
          { key: 'tags', label: 'Tags', type: 'tags' },
          img('image', 'Card image'),
        ] },
      t('cta', 'CTA button label'),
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
    ],
  },
];