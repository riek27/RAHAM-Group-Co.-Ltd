import type { Field } from '@/components/admin/ui';

export type CompanyProfileSection = {
  key: string;
  label: string;
  icon: string;
  fields: Field[];
};

const statFields: Field[] = [
  { key: 'value', label: 'Value', type: 'text' },
  { key: 'label', label: 'Label', type: 'text' },
  { key: 'suffix', label: 'Suffix (optional)', type: 'text' },
];

export const COMPANY_PROFILE_SECTIONS: CompanyProfileSection[] = [
  {
    key: 'hero',
    label: 'Hero',
    icon: 'fas fa-star',
    fields: [
      { key: 'badge', label: 'Badge', type: 'text' },
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'titleHighlight', label: 'Title highlight', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
      { key: 'intro', label: 'Intro paragraph', type: 'area', rows: 4 },
      { key: 'image', label: 'Hero background image', type: 'image' },
      {
        key: 'stats',
        label: 'Hero stats',
        type: 'list',
        itemLabel: 'stat',
        titleKey: 'label',
        newItem: { value: '', label: '', suffix: '' },
        fields: statFields,
      },
      { key: 'ctaPrimary', label: 'Primary button label', type: 'text' },
      { key: 'ctaSecondary', label: 'Secondary button label', type: 'text' },
    ],
  },
  {
    key: 'overview',
    label: 'Overview',
    icon: 'fas fa-building',
    fields: [
      { key: 'label', label: 'Section label', type: 'text' },
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'titleHighlight', label: 'Title highlight', type: 'text' },
      { key: 'body1', label: 'Paragraph 1', type: 'area', rows: 4 },
      { key: 'body2', label: 'Paragraph 2', type: 'area', rows: 4 },
      { key: 'body3', label: 'Paragraph 3', type: 'area', rows: 4 },
      { key: 'image', label: 'Overview image', type: 'image' },
      { key: 'checks', label: 'Checklist points', type: 'lines', rows: 5 },
      {
        key: 'facts',
        label: 'Key facts',
        type: 'list',
        itemLabel: 'fact',
        titleKey: 'label',
        newItem: { value: '', label: '', suffix: '' },
        fields: statFields,
      },
    ],
  },
  {
    key: 'capabilities',
    label: 'Capabilities',
    icon: 'fas fa-layer-group',
    fields: [
      { key: 'label', label: 'Section label', type: 'text' },
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'titleHighlight', label: 'Title highlight', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'area', rows: 3 },
      {
        key: 'items',
        label: 'Capability cards',
        type: 'list',
        itemLabel: 'capability',
        titleKey: 'title',
        newItem: { icon: '', title: '', desc: '', metric: '' },
        fields: [
          { key: 'icon', label: 'Icon (Lucide name)', type: 'text', placeholder: 'shield' },
          { key: 'title', label: 'Title', type: 'text' },
          { key: 'desc', label: 'Description', type: 'area', rows: 3 },
          { key: 'metric', label: 'Metric / highlight (optional)', type: 'text' },
        ],
      },
    ],
  },
  {
    key: 'documents',
    label: 'Documents & Downloads',
    icon: 'fas fa-file-pdf',
    fields: [
      { key: 'label', label: 'Section label', type: 'text' },
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'titleHighlight', label: 'Title highlight', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'area', rows: 3 },
      {
        key: 'items',
        label: 'Downloadable documents',
        type: 'list',
        itemLabel: 'document',
        titleKey: 'title',
        newItem: { title: '', description: '', category: '', date: '', file: '' },
        fields: [
          { key: 'title', label: 'Document title', type: 'text' },
          { key: 'description', label: 'Description', type: 'area', rows: 2 },
          { key: 'category', label: 'Category', type: 'text', placeholder: 'Company Profile' },
          { key: 'date', label: 'Date / version', type: 'text', placeholder: '2026' },
          {
            key: 'file',
            label: 'Upload document (PDF, Word, Excel, etc.)',
            type: 'file',
            hint: 'Uploads go to the blob store, same as images on the other pages.',
          },
        ],
      },
    ],
  },
  {
    key: 'cta',
    label: 'Contact CTA',
    icon: 'fas fa-envelope',
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'titleHighlight', label: 'Title highlight', type: 'text' },
      { key: 'body', label: 'Body', type: 'area', rows: 3 },
      { key: 'image', label: 'Background image', type: 'image' },
      { key: 'email', label: 'Email', type: 'text' },
      { key: 'phone', label: 'Phone', type: 'text' },
      { key: 'address', label: 'Address', type: 'text' },
    ],
  },
];