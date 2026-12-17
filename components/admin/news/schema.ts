// components/admin/news/schema.ts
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

export const NEWS_SECTIONS: Section[] = [
  {
    key: 'hero', label: 'Hero', icon: 'fas fa-image',
    fields: [
      t('badge', 'Eyebrow badge'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      t('subtitle', 'Subtitle line'),
      a('intro', 'Intro paragraph', 3),
      img('image', 'Hero image', '2000 × 1200 px recommended. Skyline or newsroom imagery works best.'),
      t('ctaPrimary', 'Primary button label'),
      t('ctaSecondary', 'Secondary button label'),
    ],
  },
  {
    key: 'feed', label: 'News Stories', icon: 'fas fa-newspaper',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      t('emptyTitle', 'Empty-state title', 'Shown when search or filters match no stories.'),
      a('emptyBody', 'Empty-state message', 2),
      { key: 'items', label: 'Stories — add, edit, reorder, remove', type: 'list', titleKey: 'title', itemLabel: 'Story',
        newItem: {
          title: 'New story', category: 'Announcements', date: '2026-01-01',
          author: 'RAHAM Communications', readTime: '3 min read',
          excerpt: '', body: [], image: '', tags: [],
        },
        fields: [
          t('title', 'Headline'),
          t('category', 'Topic / category', 'Stories with the same topic group under one filter chip.'),
          t('date', 'Publish date', 'Format YYYY-MM-DD. The newest story takes the featured slot.'),
          t('author', 'Author / desk'),
          t('readTime', 'Read time', 'e.g. 4 min read'),
          img('image', 'Story image', '1200 × 900 px recommended.'),
          a('excerpt', 'Short description (shown collapsed)', 2),
          { key: 'body', label: 'Full article — one paragraph per line', type: 'lines', rows: 6 },
          { key: 'tags', label: 'Tags', type: 'tags' },
        ] },
    ],
  },
  {
    key: 'press', label: 'Press Band', icon: 'fas fa-bullhorn',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      img('image', 'Background image for press band', '1400 px wide recommended.'),
      statList('stats', 'Press stats'),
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