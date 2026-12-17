// components/admin/alubol/schema.ts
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
    { key: 'items', label: 'Services', type: 'list', titleKey: 'title', itemLabel: 'Service',
      newItem: { icon: 'gem', title: 'New service', desc: '' },
      fields: [
        t('icon', 'Icon (Lucide name)', iconHint),
        t('title', 'Title'),
        a('desc', 'Description', 2),
      ] },
  ],
});

export const ALUBOL_SECTIONS: Section[] = [
  {
    key: 'hero', label: 'Hero', icon: 'fas fa-image',
    fields: [
      t('badge', 'Eyebrow badge'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      t('subtitle', 'Subtitle line'),
      a('intro', 'Intro paragraph', 3),
      img('image', 'Hero image', '2000 × 1200 px recommended. Gold, mining or heavy-equipment imagery works best.'),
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
    key: 'operations', label: 'Operations Header', icon: 'fas fa-layer-group',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
    ],
  },
  division('trading', 'Gold Trading', 'fas fa-coins', 'e.g. gem, coins, scale, globe, file-check'),
  division('ethics', 'Ethical Standards', 'fas fa-shield-alt', 'e.g. heart-handshake, shield-check, users, leaf, hard-hat'),
  division('equipment', 'Equipment Supply', 'fas fa-tools', 'e.g. hammer, truck, cog, shield, wrench'),
  {
    key: 'custody', label: 'Chain of Custody', icon: 'fas fa-link',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      img('image', 'Background image for custody band', '1400 px wide recommended.'),
      { key: 'steps', label: 'Custody stages', type: 'list', titleKey: 'title', itemLabel: 'Stage',
        newItem: { num: '01', title: 'New stage', tag: '', desc: '', icon: 'gem' },
        fields: [
          t('num', 'Stage number', 'e.g. 01, 02, 03'),
          t('title', 'Title'),
          t('tag', 'Tagline (gold line)'),
          a('desc', 'Description', 2),
          t('icon', 'Icon (Lucide name)', 'e.g. users, scale, file-check, plane'),
        ] },
      statList('stats', 'Custody stats'),
    ],
  },
  {
    key: 'investment', label: 'Investment', icon: 'fas fa-handshake',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      img('image', 'Partnership image', '1400 × 900 px recommended.'),
      { key: 'features', label: 'Feature cards', type: 'list', titleKey: 'title', itemLabel: 'Feature',
        newItem: { icon: 'gem', title: 'New feature', desc: '' },
        fields: [
          t('icon', 'Icon (Lucide name)', 'e.g. gem, handshake, shield-check'),
          t('title', 'Title'),
          a('desc', 'Description', 2),
        ] },
      { key: 'items', label: 'Partnership lines', type: 'list', titleKey: 'text', itemLabel: 'Partnership',
        newItem: { icon: 'handshake', text: '' },
        fields: [
          t('icon', 'Icon (Lucide name)', 'e.g. handshake, mountain, users, hard-hat, graduation-cap'),
          t('text', 'Partnership line'),
        ] },
      a('body', 'Closing paragraph', 3),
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
      t('phone', 'Primary phone number'),
      t('phone2', 'Secondary phone number', 'Leave empty to hide it on the page.'),
      t('headOffice', 'Head office address'),
      t('fieldOps', 'Field operations line', 'Shown with a mountain icon in the footer of the CTA.'),
    ],
  },
];