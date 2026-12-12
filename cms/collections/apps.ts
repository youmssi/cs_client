import type { CollectionConfig } from 'payload';
import { anyone, authenticated } from '../access';
import { slugField } from '../fields/slug';
import { revalidateContentHooks } from '../hooks/revalidate';

export const APP_CATEGORIES = [
  'Healthcare',
  'Education',
  'Finance',
  'Logistics',
  'HR',
  'ERP',
  'Government',
  'Retail',
  'Manufacturing',
  'Other',
] as const;

/** Entries of the app catalog block. */
export const Apps: CollectionConfig = {
  slug: 'apps',
  hooks: revalidateContentHooks,
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'category', 'featured', 'sort_order'], group: 'Content' },
  defaultSort: 'sort_order',
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    slugField,
    { name: 'tagline', type: 'text', localized: true },
    { name: 'description', type: 'textarea', localized: true },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'external_url', type: 'text', label: 'External URL' },
    { name: 'category', type: 'select', options: [...APP_CATEGORIES], defaultValue: 'Other' },
    {
      type: 'row',
      fields: [
        { name: 'is_saas', type: 'checkbox', label: 'SaaS' },
        { name: 'is_on_premise', type: 'checkbox', label: 'On-premise' },
        { name: 'is_hybrid', type: 'checkbox', label: 'Hybrid' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'sort_order', type: 'number', defaultValue: 0 },
        { name: 'featured', type: 'checkbox' },
      ],
    },
  ],
};
