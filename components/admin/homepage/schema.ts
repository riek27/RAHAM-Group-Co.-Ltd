// components/admin/homepage/schema.ts
import type { Field } from '@/components/admin/ui';
import type { HomeContent } from '@/lib/content';

const t = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'text', hint });
const a = (key: string, label: string, rows = 3): Field => ({ key, label, type: 'area', rows });
const img = (key: string, label: string): Field => ({ key, label, type: 'image' });
const tags = (key: string, label: string): Field => ({ key, label, type: 'tags' });
const lines = (key: string, label: string): Field => ({ key, label, type: 'lines' });
const icon = (): Field => t('icon', 'Icon (Lucide name)', 'e.g. shield-check, truck, gem — see lucide.dev/icons');

const item3 = (): Field[] => [icon(), t('title', 'Title'), a('desc', 'Description', 2)];

export const SECTIONS: { key: keyof HomeContent; label: string; icon: string; fields: Field[] }[] = [
  {
    key: 'hero', label: 'Hero', icon: 'fas fa-image',
    fields: [
      t('badge', 'Badge text'), t('titleA', 'Title — part 1'), t('titleHighlight', 'Title — gold part'), t('titleB', 'Title — part 2'),
      a('subtitle', 'Subtitle'), t('primaryCta', 'Primary button label'), t('secondaryCta', 'Secondary button label'),
      { key: 'slides', label: 'Hero slideshow images', type: 'images', itemLabel: 'Slide', hint: 'First slide shows first. Drag & drop supported, with live progress.' },
      { key: 'stats', label: 'Counters', type: 'list', titleKey: 'label', itemLabel: 'Counter', newItem: { value: '0', label: 'Metric', suffix: '' }, fields: [t('value', 'Number'), t('label', 'Label'), t('suffix', 'Suffix (e.g. %)')] },
      t('glanceTitle', 'Glance card — title'), t('glanceSubtitle', 'Glance card — subtitle'), t('glanceFootnote', 'Glance card — footnote'),
    ],
  },
  {
    key: 'about', label: 'About', icon: 'fas fa-info-circle',
    fields: [
      t('eyebrow', 'Eyebrow'), t('title', 'Title'), t('highlight', 'Title — gold part'),
      a('lead', 'Lead paragraph'), a('body', 'Body paragraph'), t('quote', 'Quote'),
      img('image', 'Main image'), img('imageSmall', 'Small overlapping image'),
      { key: 'profileDoc', label: 'Company profile document', type: 'file', hint: 'PDF/DOC. When set, “Request Profile” buttons link to it instead of email.' },
      { key: 'features', label: 'Feature chips', type: 'list', titleKey: 'title', itemLabel: 'Feature', newItem: { icon: 'star', title: 'New feature', desc: '' }, fields: item3() },
      { key: 'values', label: 'Core values', type: 'list', titleKey: 'title', itemLabel: 'Value', newItem: { icon: 'star', title: 'New value', desc: '' }, fields: item3() },
      { key: 'vision', label: 'Vision card', type: 'group', fields: [t('title', 'Title'), a('body', 'Body'), tags('tags', 'Tags')] },
      { key: 'mission', label: 'Mission card', type: 'group', fields: [t('title', 'Title'), a('body', 'Body'), tags('tags', 'Tags')] },
    ],
  },
  {
    key: 'sectors', label: 'Sectors', icon: 'fas fa-layer-group',
    fields: [
      t('eyebrow', 'Eyebrow'), t('title', 'Title'), t('highlight', 'Title — gold part'), a('subtitle', 'Subtitle', 2),
      t('darkTitle', 'Dark card — title'), t('darkHighlight', 'Dark card — gold part'), a('darkDesc', 'Dark card — text', 2),
      { key: 'items', label: 'Sector cards', type: 'list', titleKey: 'title', itemLabel: 'Sector', newItem: { icon: 'layers', title: 'New sector', desc: '', tags: [], image: '', company: '', href: '/' }, fields: [icon(), t('title', 'Title'), a('desc', 'Description'), tags('tags', 'Tags'), img('image', 'Card image'), t('company', 'Led by (company)'), t('href', 'Company link')] },
    ],
  },
  {
    key: 'subsidiaries', label: 'Subsidiaries', icon: 'fas fa-building',
    fields: [
      t('eyebrow', 'Eyebrow'), t('title', 'Title'), t('highlight', 'Title — gold part'), a('subtitle', 'Subtitle', 2),
      { key: 'items', label: 'Companies', type: 'list', titleKey: 'name', itemLabel: 'Company', newItem: { letter: 'N', icon: 'building', name: 'New company', legal: '', tagline: '', desc: '', tags: [], href: '/', email: '' }, fields: [t('letter', 'Monogram letter'), icon(), t('name', 'Name'), t('legal', 'Legal name'), t('tagline', 'Tagline (hero glance card)'), a('desc', 'Description'), tags('tags', 'Tags'), t('href', 'Company page link'), t('email', 'Contact email')] },
    ],
  },
  {
    key: 'leadership', label: 'Leadership', icon: 'fas fa-users',
    fields: [
      t('eyebrow', 'Eyebrow'), t('title', 'Title'), t('highlight', 'Title — gold part'),
      a('lead', 'Lead paragraph'), a('body', 'Body paragraph'), t('quote', 'Quote'),
      lines('checks', 'Governance checklist'),
      { key: 'cards', label: 'Governance cards', type: 'list', titleKey: 'title', itemLabel: 'Card', newItem: { icon: 'users', title: 'New card', desc: '', tag: '' }, fields: [icon(), t('title', 'Title'), a('desc', 'Description'), t('tag', 'Footer tag')] },
      {
        key: 'managingDirector',
        label: 'Managing Director Spotlight',
        type: 'group',
        hint: 'Featured subsidiary leader card shown alongside the four governance cards.',
        fields: [
          t('name', 'Full name'),
          { key: 'role', label: 'Role / title', type: 'text', placeholder: 'Managing Director, Ayiikos Engineering' },
          { key: 'company', label: 'Company / subsidiary', type: 'text', placeholder: 'Ayiikos Engineering' },
          {
            key: 'photo',
            label: 'Portrait photo',
            type: 'image',
            hint: 'Uploads to the same blob store as other images. Recommended: vertical portrait, 3:4 ratio.',
          },
          a('bio1', 'Biography — paragraph 1', 4),
          a('bio2', 'Biography — paragraph 2', 4),
          {
            key: 'highlights',
            label: 'Highlights / focus areas',
            type: 'lines',
            hint: 'One highlight per line. Shown as chips on the card.',
          },
        ],
      },
    ],
  },
  {
    key: 'services', label: 'Services', icon: 'fas fa-concierge-bell',
    fields: [
      t('eyebrow', 'Eyebrow'), t('title', 'Title'), t('highlight', 'Title — gold part'), a('subtitle', 'Subtitle', 2),
      { key: 'items', label: 'Service cards', type: 'list', titleKey: 'title', itemLabel: 'Service', newItem: { icon: 'wrench', title: 'New service', desc: '', points: [] }, fields: [icon(), t('title', 'Title'), a('desc', 'Short description', 2), lines('points', 'Bullet points')] },
    ],
  },
  {
    key: 'approach', label: 'Approach', icon: 'fas fa-diagram-project',
    fields: [
      t('eyebrow', 'Eyebrow'), t('title', 'Title'), t('highlight', 'Title — gold part'), a('subtitle', 'Subtitle', 2),
      { key: 'steps', label: 'Process steps', type: 'list', titleKey: 'title', itemLabel: 'Step', newItem: { icon: 'check', title: 'New step', desc: '', note: '' }, fields: [icon(), t('title', 'Title'), a('desc', 'Description'), t('note', 'Footer note')] },
    ],
  },
  {
    key: 'projects', label: 'Projects', icon: 'fas fa-folder-open',
    fields: [
      t('eyebrow', 'Eyebrow'), t('title', 'Title'), t('highlight', 'Title — gold part'), a('subtitle', 'Subtitle', 2),
      { key: 'items', label: 'Projects', type: 'list', titleKey: 'title', itemLabel: 'Project', newItem: { anchor: 'new-project', icon: 'folder', category: 'Category', title: 'New project', location: '', company: '', period: '', desc: '', image: '', doc: '', stats: [], tags: [], featured: false }, fields: [
        { key: 'featured', label: 'Featured (large layout)', type: 'bool' },
        t('title', 'Title'), t('anchor', 'Case-study anchor', 'Used in /projects#anchor'), icon(), t('category', 'Category badge'),
        t('location', 'Location'), t('company', 'Delivered by'), t('period', 'Period'), a('desc', 'Description', 4),
        img('image', 'Project image'),
        { key: 'doc', label: 'Case study document', type: 'file', hint: 'Optional PDF — “View Case Study” links to it when set.' },
        { key: 'stats', label: 'Key figures', type: 'list', titleKey: 'label', itemLabel: 'Figure', newItem: { value: '0', label: 'Metric' }, fields: [t('value', 'Value'), t('label', 'Label')] },
        tags('tags', 'Tags'),
      ] },
    ],
  },
  {
    key: 'why', label: 'Why RAHAM', icon: 'fas fa-award',
    fields: [
      t('eyebrow', 'Eyebrow'), t('title', 'Title — part 1'), t('highlight', 'Title — gold part'), t('titleB', 'Title — part 2'), a('subtitle', 'Subtitle', 2),
      { key: 'items', label: 'Commitments', type: 'list', titleKey: 'title', itemLabel: 'Commitment', newItem: { icon: 'star', title: 'New commitment', desc: '' }, fields: item3() },
    ],
  },
  {
    key: 'news', label: 'News', icon: 'fas fa-newspaper',
    fields: [
      t('eyebrow', 'Eyebrow'), t('title', 'Title'), t('highlight', 'Title — gold part'),
      { key: 'items', label: 'Articles', type: 'list', titleKey: 'title', itemLabel: 'Article', newItem: { image: '', category: 'News', date: '', title: 'New article', excerpt: '', href: '#contact' }, fields: [img('image', 'Cover image'), t('category', 'Category badge'), t('date', 'Date label'), t('title', 'Headline'), a('excerpt', 'Excerpt'), t('href', 'Read-more link')] },
    ],
  },
  {
    key: 'contact', label: 'Contact', icon: 'fas fa-envelope',
    fields: [
      t('eyebrow', 'Eyebrow'), t('title', 'Title'), t('highlight', 'Title — gold part'), a('subtitle', 'Subtitle', 2),
      { key: 'offices', label: 'Offices', type: 'list', titleKey: 'name', itemLabel: 'Office', newItem: { name: 'New office', flag: '🏳️', kind: 'Regional Office', address: '', phone: '', phone2: '', email: '', hours: '', maps: '', head: false }, fields: [
        { key: 'head', label: 'Head office (dark card)', type: 'bool' },
        t('name', 'City'), t('flag', 'Flag emoji'), t('kind', 'Badge label'), t('address', 'Address line'),
        t('phone', 'Phone 1'), t('phone2', 'Phone 2 (optional)'), t('email', 'Email (optional)'), t('hours', 'Hours (optional)'), t('maps', 'Google Maps link'),
      ] },
      t('email', 'General email'), t('hours1', 'Office hours — line 1'), t('hours2', 'Office hours — line 2'),
      t('mapQuery', 'Map search query', 'e.g. City Mall, Juba, South Sudan'),
      { key: 'socials', label: 'Social links', type: 'group', fields: [t('linkedin', 'LinkedIn'), t('facebook', 'Facebook'), t('x', 'X (Twitter)'), t('youtube', 'YouTube')] },
    ],
  },
  {
    key: 'finalCta', label: 'Final CTA', icon: 'fas fa-bullhorn',
    fields: [
      t('eyebrow', 'Eyebrow'), t('titleA', 'Title — part 1'), t('highlight', 'Title — gold part'), t('titleB', 'Title — part 2'),
      a('subtitle', 'Subtitle'), img('image', 'Background image'),
    ],
  },
];