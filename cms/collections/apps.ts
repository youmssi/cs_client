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
  'Events',
  'Productivity',
  'Training',
  'OpenSource',
  'Community',
  'Other',
] as const;

/** Lifecycle of a solution, as in the product register of the company reference. */
export const APP_STATUSES = ['live', 'pilot', 'in_development', 'coming_soon'] as const;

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
    {
      name: 'external_url',
      type: 'text',
      label: 'Page URL',
      admin: { description: 'Page about the solution: /apps/<slug> on this site, or empty.' },
    },
    {
      name: 'site_url',
      type: 'text',
      label: 'Site URL',
      admin: { description: 'Canonical address where the solution is deployed (opens in a new tab).' },
    },
    {
      type: 'row',
      fields: [
        { name: 'category', type: 'select', options: [...APP_CATEGORIES], defaultValue: 'Other' },
        { name: 'status', type: 'select', options: [...APP_STATUSES], defaultValue: 'live' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'price_from', type: 'text', localized: true, label: 'Price from' },
        { name: 'licence', type: 'text', localized: true },
      ],
    },
    {
      name: 'features',
      type: 'textarea',
      localized: true,
      label: 'Key features',
      admin: { description: 'One feature per line.' },
    },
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
