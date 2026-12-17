// components/admin/ayiikos/schema.ts
import type { Field } from '@/components/admin/ui';

const t = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'text', hint });
const a = (key: string, label: string, rows = 3): Field => ({ key, label, type: 'area', rows });
const img = (key: string, label: string, hint?: string): Field => ({ key, label, type: 'image', hint });


export const AYIIKOS_SECTIONS: { key: string; label: string; icon: string; fields: Field[] }[] = [
  {
    key: 'hero', label: 'Hero', icon: 'fas fa-image',
    fields: [
      t('badge', 'Eyebrow badge'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      t('subtitle', 'Subtitle line'),
      a('intro', 'Intro paragraph', 3),
      img('image', 'Hero image', '2000 × 1200 px recommended. Dark imagery works best.'),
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
    key: 'services', label: 'Services', icon: 'fas fa-concierge-bell',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      { key: 'items', label: 'Service cards', type: 'list', titleKey: 'title', itemLabel: 'Service',
        newItem: { icon: 'wrench', title: 'New service', desc: '', points: [] },
        fields: [
          t('icon', 'Icon (Lucide name)', 'e.g. hard-hat, flame, building-2, clipboard-check'),
          t('title', 'Title'),
          a('desc', 'Short description', 2),
          { key: 'points', label: 'Bullet points', type: 'lines', rows: 4 },
        ] },
    ],
  },
  {
    key: 'capabilities', label: 'Capabilities', icon: 'fas fa-cogs',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      { key: 'items', label: 'Capability cards', type: 'list', titleKey: 'title', itemLabel: 'Capability',
        newItem: { icon: 'layers', title: 'New capability', desc: '', metric: '' },
        fields: [
          t('icon', 'Icon (Lucide name)', 'e.g. layers, graduation-cap, settings, map-pin'),
          t('title', 'Title'),
          a('desc', 'Description', 2),
          t('metric', 'Metric label (bottom of card)'),
        ] },
    ],
  },
  {
    key: 'industries', label: 'Industries Served', icon: 'fas fa-industry',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      { key: 'items', label: 'Industry cards', type: 'list', titleKey: 'title', itemLabel: 'Industry',
        newItem: { icon: 'landmark', title: 'New industry', desc: '' },
        fields: [
          t('icon', 'Icon (Lucide name)', 'e.g. landmark, flame, building-2, heart-handshake'),
          t('title', 'Title'),
          a('desc', 'Description', 2),
        ] },
    ],
  },
  {
    key: 'eco', label: 'ECO-AYiiKOS', icon: 'fas fa-leaf',
    fields: [
      t('label', 'Eyebrow label'),
      t('name', 'Initiative name'),
      t('tagline', 'Tagline'),
      a('body', 'Introduction', 3),
      a('overallGoal', 'Overall Goal', 3),
      a('mission', 'Mission', 3),
      a('vision', 'Vision', 3),
      { key: 'objectives', label: 'Core objectives', type: 'lines', rows: 5 },
      img('image', 'Primary image', 'Used in the hero split layout. 1400 × 900 px recommended.'),
      img('imageSecondary', 'Secondary image (objectives panel)', 'Used in the split layout on the left side of the objectives section. 1200 px wide recommended.'),
    ],
  },
  {
    key: 'safety', label: 'Safety & Compliance', icon: 'fas fa-shield-halved',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('intro', 'Intro paragraph', 3),
      { key: 'items', label: 'Safety items', type: 'list', titleKey: 'title', itemLabel: 'Safety item',
        newItem: { title: 'New item', body: '' },
        fields: [t('title', 'Heading'), a('body', 'Description', 2)] },
      a('closing', 'Closing statement', 3),
    ],
  },
  {
    key: 'projects', label: 'Projects', icon: 'fas fa-folder-open',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      { key: 'items', label: 'Project cards', type: 'list', titleKey: 'title', itemLabel: 'Project',
        newItem: { title: 'New project', location: '', period: '', desc: '', image: '', tags: [], stats: [] },
        fields: [
          t('title', 'Title'),
          t('location', 'Location'),
          t('period', 'Period'),
          a('desc', 'Description', 3),
          img('image', 'Project image'),
          { key: 'tags', label: 'Tags', type: 'tags' },
          { key: 'stats', label: 'Stats', type: 'list', titleKey: 'label', itemLabel: 'Stat',
            newItem: { value: '0', label: 'Metric' },
            fields: [t('value', 'Value'), t('label', 'Label'), t('suffix', 'Suffix (optional)')] },
        ] },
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