// components/admin/services/schema.ts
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

const category = (key: string, label: string, icon: string, iconHint: string): Section => ({
  key, label, icon,
  fields: [
    t('icon', 'Category icon (Lucide name)', iconHint),
    t('label', 'Eyebrow label / sector name'),
    t('title', 'Title — part 1'),
    t('titleHighlight', 'Title — gold part'),
    a('subtitle', 'Category subtitle', 2),
    t('watermark', 'Background watermark word', 'e.g. BUILD, RELIEF, GROW, MINE'),
    { key: 'items', label: 'Services', type: 'list', titleKey: 'title', itemLabel: 'Service',
      newItem: { icon: 'cog', title: 'New service', desc: '', image: '', ticks: [], closing: '' },
      fields: [
        t('icon', 'Icon (Lucide name)', iconHint),
        t('title', 'Service title'),
        a('desc', 'Intro paragraph', 3),
        img('image', 'Service image', '1200 × 900 px recommended.'),
        { key: 'ticks', label: 'Tick list — one item per line', type: 'lines', rows: 5 },
        a('closing', 'Closing paragraph', 2),
      ] },
  ],
});

export const SERVICES_SECTIONS: Section[] = [
  {
    key: 'hero', label: 'Hero', icon: 'fas fa-image',
    fields: [
      t('badge', 'Eyebrow badge'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      t('subtitle', 'Subtitle line'),
      a('intro', 'Intro paragraph', 3),
      img('image', 'Hero image', '2000 × 1200 px recommended. Skyline, construction or infrastructure imagery works best.'),
      statList('stats', 'Hero stats'),
      t('ctaPrimary', 'Primary button label'),
      t('ctaSecondary', 'Secondary button label'),
    ],
  },
  category('engineering', 'Engineering & Construction', 'fas fa-hard-hat', 'e.g. hard-hat, route, fuel, building-2, cog'),
  category('humanitarian', 'Humanitarian & Logistics', 'fas fa-hands-helping', 'e.g. life-buoy, heart-handshake, warehouse, truck, package'),
  category('agriculture', 'Agriculture & Food Security', 'fas fa-seedling', 'e.g. wheat, sprout, beef, factory, leaf'),
  category('mining', 'Mining & Investment', 'fas fa-gem', 'e.g. gem, hammer, handshake, coins, mountain'),
  {
    key: 'delivery', label: 'Delivery Band', icon: 'fas fa-tasks',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      img('image', 'Background image for delivery band', '1400 px wide recommended.'),
      { key: 'steps', label: 'Delivery stages', type: 'list', titleKey: 'title', itemLabel: 'Stage',
        newItem: { num: '01', title: 'New stage', tag: '', desc: '', icon: 'clipboard-list' },
        fields: [
          t('num', 'Stage number', 'e.g. 01, 02, 03'),
          t('title', 'Title'),
          t('tag', 'Tagline (gold line)'),
          a('desc', 'Description', 2),
          t('icon', 'Icon (Lucide name)', 'e.g. clipboard-list, pencil-ruler, hard-hat, badge-check'),
        ] },
      statList('stats', 'Delivery stats'),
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
      t('email', 'Email address', 'Group-level inquiries email — confirm this is correct.'),
      t('phone', 'Phone number'),
      t('address', 'Head office address'),
    ],
  },
];