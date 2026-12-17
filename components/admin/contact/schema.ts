// components/admin/contact/schema.ts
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

export const CONTACT_SECTIONS: Section[] = [
  {
    key: 'hero', label: 'Hero', icon: 'fas fa-image',
    fields: [
      t('badge', 'Eyebrow badge'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      t('subtitle', 'Subtitle line'),
      a('intro', 'Intro paragraph', 3),
      img('image', 'Hero image', '2000 × 1200 px recommended.'),
      statList('stats', 'Hero stats'),
      t('ctaPrimary', 'Primary button label'),
      t('ctaSecondary', 'Secondary button label'),
    ],
  },
  {
    key: 'offices', label: 'Office Cards', icon: 'fas fa-city',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      { key: 'items', label: 'Cities / offices', type: 'list', titleKey: 'city', itemLabel: 'Office',
        newItem: {
          city: 'New city', country: '', flag: '🏳️', role: 'Desk', address: '', hours: '',
          note: '', phones: [], emails: [], mapQuery: '',
        },
        fields: [
          t('city', 'City'),
          t('country', 'Country'),
          t('flag', 'Flag emoji'),
          t('role', 'Role badge', 'e.g. Head Office, Trade & Logistics Desk'),
          t('address', 'Address'),
          t('hours', 'Opening hours'),
          t('note', 'Short note', 'One line shown under the hours.'),
          { key: 'phones', label: 'Phone lines — one per line', type: 'lines', rows: 3 },
          { key: 'emails', label: 'Emails — one per line', type: 'lines', rows: 2 },
          t('mapQuery', 'Directions search query', 'e.g. City Mall, Juba, South Sudan'),
        ] },
    ],
  },
  {
    key: 'visit', label: 'Map & Visit', icon: 'fas fa-map-marked-alt',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      t('embedUrl', 'Map embed URL', 'OpenStreetMap embed URL — no API key needed. Replace bbox/marker to move the pin.'),
      t('mapTitle', 'Map title bar', 'Shown above the map and on the floating pin card.'),
      { key: 'points', label: 'Visit notes — one per line', type: 'lines', rows: 4 },
    ],
  },
  {
    key: 'form', label: 'Quote Form', icon: 'fas fa-file-invoice-dollar',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      t('accessKey', 'Web3Forms access key', 'Paste your key from web3forms.com. While empty, the form opens the visitor\u2019s email app with the brief pre-filled instead.'),
      t('subject', 'Email subject line', 'Used for both Web3Forms and the email-app fallback.'),
      a('noticeNoKey', 'Notice shown while no key is set', 2),
      t('successTitle', 'Success title'),
      a('successBody', 'Success message', 2),
      { key: 'sectors', label: 'Sector options — one per line', type: 'lines', rows: 6 },
      { key: 'budgets', label: 'Budget options — one per line', type: 'lines', rows: 5 },
      { key: 'timelines', label: 'Timeline options — one per line', type: 'lines', rows: 5 },
    ],
  },
  {
    key: 'directory', label: 'Direct Lines', icon: 'fas fa-address-book',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      { key: 'items', label: 'Desk cards', type: 'list', titleKey: 'title', itemLabel: 'Desk',
        newItem: { icon: 'building-2', title: 'New desk', desc: '', email: '' },
        fields: [
          t('icon', 'Icon (Lucide name)', 'e.g. building-2, ship, sprout, gem'),
          t('title', 'Desk title'),
          a('desc', 'Description', 2),
          t('email', 'Email address'),
        ] },
    ],
  },
  {
    key: 'faq', label: 'FAQ', icon: 'fas fa-question-circle',
    fields: [
      t('label', 'Eyebrow label'),
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('subtitle', 'Subtitle', 2),
      { key: 'items', label: 'Questions', type: 'list', titleKey: 'q', itemLabel: 'Question',
        newItem: { q: 'New question', a: '' },
        fields: [t('q', 'Question'), a('a', 'Answer', 3)] },
    ],
  },
  {
    key: 'cta', label: 'Closing CTA', icon: 'fas fa-phone-alt',
    fields: [
      t('title', 'Title — part 1'),
      t('titleHighlight', 'Title — gold part'),
      a('body', 'Body', 3),
      img('image', 'Background image'),
      t('email', 'Email address'),
      t('phone', 'Primary phone'),
      t('phone2', 'Secondary phone'),
      t('address', 'Address line'),
    ],
  },
];