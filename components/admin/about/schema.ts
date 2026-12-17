// components/admin/about/schema.ts
import type { Field } from '@/components/admin/ui';
import type { AboutContent } from '@/lib/about';

const t = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'text', hint });
const a = (key: string, label: string, rows = 3): Field => ({ key, label, type: 'area', rows });
const img = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'image', hint });

export const ABOUT_SECTIONS: { key: keyof AboutContent; label: string; icon: string; fields: Field[] }[] = [
  {
    key: 'hero', label: 'Hero', icon: 'fas fa-image',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 3),
      img('image', 'Hero image', 'Recommended 2000 × 1200 px. Dark imagery works best.'),
      t('ctaPrimary', 'Primary button label'),
      t('ctaSecondary', 'Secondary button label'),
    ],
  },
  {
    key: 'overview', label: 'Overview', icon: 'fas fa-building',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('body1', 'First paragraph', 3),
      a('body2', 'Second paragraph', 3),
      img('image', 'Overview photograph'),
      {
        key: 'stats', label: 'Overview stats', type: 'list', titleKey: 'label', itemLabel: 'Stat',
        newItem: { value: '0', label: 'Metric' },
        fields: [t('value', 'Value'), t('label', 'Label'), t('suffix', 'Suffix (optional)')],
      },
    ],
  },
  {
    key: 'history', label: 'History & foundation', icon: 'fas fa-landmark',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('intro', 'Introduction paragraph', 3),
      a('disclaimer', 'Editorial note (shown to readers as an aside)', 2),
      {
        key: 'timeline', label: 'Timeline', type: 'list', titleKey: 'title', itemLabel: 'Milestone',
        newItem: { year: 'Year', title: 'Milestone', desc: '' },
        fields: [t('year', 'Year or phase label'), t('title', 'Headline'), a('desc', 'Description', 3)],
      },
    ],
  },
  {
    key: 'visionMission', label: 'Vision & mission', icon: 'fas fa-compass',
    fields: [
      t('label', 'Eyebrow label'),
      img('image', 'Background image', 'Used behind the dark navy card. 1400 px wide recommended.'),
      t('visionTitle', 'Vision — heading'),
      a('visionBody', 'Vision — body', 3),
      t('missionTitle', 'Mission — heading'),
      a('missionBody', 'Mission — body', 3),
    ],
  },
  {
    key: 'values', label: 'Core values', icon: 'fas fa-award',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      {
        key: 'items', label: 'Values', type: 'list', titleKey: 'title', itemLabel: 'Value',
        newItem: { icon: 'star', title: 'New value', desc: '' },
        fields: [
          t('icon', 'Icon (Lucide name)', 'e.g. shield-check, award, leaf, users, lightbulb'),
          t('title', 'Title'),
          a('desc', 'Description', 3),
        ],
      },
    ],
  },
  {
    key: 'subsidiaries', label: 'Subsidiaries', icon: 'fas fa-sitemap',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      {
        key: 'cards', label: 'Subsidiary cards', type: 'list', titleKey: 'name', itemLabel: 'Subsidiary',
        newItem: { letter: 'N', name: 'New company', legal: '', industry: '', desc: '', href: '/', image: '' },
        fields: [
          t('letter', 'Monogram letter'),
          t('name', 'Trading name'),
          t('legal', 'Legal entity name'),
          t('industry', 'Industry tagline'),
          a('desc', 'Short description', 2),
          t('href', 'Company page URL'),
          img('image', 'Cover image'),
        ],
      },
    ],
  },
  {
    key: 'impact', label: 'Impact', icon: 'fas fa-chart-line',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      {
        key: 'stats', label: 'Impact stats', type: 'list', titleKey: 'label', itemLabel: 'Stat',
        newItem: { value: '0', label: 'Metric' },
        fields: [t('value', 'Value'), t('label', 'Label'), t('suffix', 'Suffix (optional)')],
      },
      a('body', 'Impact statement', 4),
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
];