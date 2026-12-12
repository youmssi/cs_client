import type { Block } from 'payload';
import { headerSection, headingFields } from '../fields/header-section';

export const DashboardShowcase: Block = {
  slug: 'dashboard-showcase',
  interfaceName: 'DashboardShowcaseBlock',
  labels: { singular: 'Dashboard showcase', plural: 'Dashboard showcases' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'primary_image', type: 'upload', relationTo: 'media' },
        { name: 'secondary_image', type: 'upload', relationTo: 'media' },
        { name: 'tertiary_image', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'features',
      type: 'array',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        {
          name: 'image_slot',
          type: 'select',
          options: ['primary', 'secondary', 'tertiary'],
          defaultValue: 'primary',
        },
      ],
    },
  ],
};

export const CustomBudget: Block = {
  slug: 'custom-budget',
  interfaceName: 'CustomBudgetBlock',
  labels: { singular: 'Custom budget', plural: 'Custom budgets' },
  fields: [
    ...headingFields,
    { name: 'trust_signals', type: 'textarea', admin: { description: 'One per line.' } },
    {
      type: 'row',
      fields: [
        { name: 'cta_text', type: 'text' },
        { name: 'cta_url', type: 'text', label: 'CTA URL' },
      ],
    },
  ],
};

export const AppCatalog: Block = {
  slug: 'app-catalog',
  interfaceName: 'AppCatalogBlock',
  labels: { singular: 'App catalog', plural: 'App catalogs' },
  fields: [headerSection, { name: 'apps', type: 'relationship', relationTo: 'apps', hasMany: true }],
};

export const ProductGrid: Block = {
  slug: 'product-grid',
  interfaceName: 'ProductGridBlock',
  labels: { singular: 'Product grid', plural: 'Product grids' },
  fields: [
    headerSection,
    {
      type: 'row',
      fields: [
        { name: 'cta_label', type: 'text', defaultValue: 'Learn more' },
        { name: 'show_all_featured', type: 'checkbox', defaultValue: true },
      ],
    },
  ],
};
