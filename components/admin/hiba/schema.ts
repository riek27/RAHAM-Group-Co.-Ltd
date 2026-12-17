// components/admin/hiba/schema.ts
import type { Field } from '@/components/admin/ui';

const t = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'text', hint });
const a = (key: string, label: string, rows = 3): Field => ({ key, label, type: 'area', rows });
const img = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'image', hint });

const serviceList: Field = {
  key: 'items', label: 'Service cards', type: 'list', titleKey: 'title', itemLabel: 'Service',
  newItem: { icon: 'wrench', title: 'New service', desc: '', points: [] },
  fields: [
    t('icon', 'Icon (Lucide name)', 'e.g. package, droplets, blanket, users, truck, warehouse'),
    t('title', 'Title'),
    a('desc', 'Short description', 2),
    { key: 'points', label: 'Bullet points', type: 'lines', rows: 4 },
  ],
};

export const HIBA_SECTIONS: { key: string; label: string; icon: string; fields: Field[] }[] = [
  {
    key: 'hero', label: 'Hero', icon: 'fas fa-image',
    fields: [
      t('badge', 'Eyebrow badge'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      t('subtitle', 'Subtitle line'),
      a('intro', 'Intro paragraph', 3),
      img('image', 'Hero image', '2000 × 1200 px recommended. Humanitarian / logistics imagery works best.'),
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
    key: 'ngoServices', label: 'NGO Supply Services', icon: 'fas fa-box',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      serviceList,
    ],
  },
  {
    key: 'logistics', label: 'Humanitarian Logistics', icon: 'fas fa-truck',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      serviceList,
    ],
  },
  {
    key: 'procurement', label: 'Procurement Services', icon: 'fas fa-clipboard-check',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      serviceList,
    ],
  },
  {
    key: 'emergency', label: 'Emergency Response', icon: 'fas fa-bolt',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('tagline', 'Tagline'),
      a('intro', 'Introduction', 4),
      { key: 'items', label: 'Capability items', type: 'list', titleKey: 'title', itemLabel: 'Item',
        newItem: { title: 'New item', body: '' },
        fields: [t('title', 'Heading'), a('body', 'Description', 2)] },
      img('image', 'Primary image', 'Used in the hero split layout. 1400 × 900 px recommended.'),
      img('imageSecondary', 'Secondary image (capabilities panel)', 'Used on the left side of the split layout. 1200 px wide recommended.'),
    ],
  },
  {
    key: 'cta', label: 'Closing CTA', icon: 'fas fa-handshake',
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