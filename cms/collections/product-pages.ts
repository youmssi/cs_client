import type { CollectionConfig } from 'payload';
import { anyone, authenticated } from '../access';
import { productBlocks } from '../blocks';
import { seoField } from '../fields/seo';
import { slugField } from '../fields/slug';
import { revalidateContentHooks } from '../hooks/revalidate';

/** Landing page of each MRVIN100 product, served at /apps/<slug>. */
export const ProductPages: CollectionConfig = {
  slug: 'product-pages',
  hooks: revalidateContentHooks,
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'release_status', 'featured_in_catalog', 'sort_order'],
    group: 'Content',
  },
  defaultSort: 'sort_order',
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  fields: [
    { name: 'name', type: 'text', required: true },
    slugField,
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Product',
          fields: [
            { name: 'tagline', type: 'text', localized: true },
            { name: 'product_logo', type: 'upload', relationTo: 'media' },
            {
              type: 'row',
              fields: [
                {
                  name: 'release_status',
                  type: 'select',
                  options: ['alpha', 'beta', 'ga', 'coming-soon'],
                  defaultValue: 'beta',
                },
                { name: 'version', type: 'text' },
                {
                  name: 'category',
                  type: 'select',
                  options: ['clinical', 'education', 'financial', 'operations', 'other'],
                  defaultValue: 'other',
                },
                { name: 'accent_color', type: 'text', admin: { description: 'Hex colour, e.g. #50B8D9.' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'target_institution', type: 'text', localized: true },
                { name: 'geography_focus', type: 'text', localized: true },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'external_url', type: 'text', label: 'Product site URL' },
                { name: 'demo_url', type: 'text', label: 'Demo URL' },
                { name: 'demo_video_url', type: 'text', label: 'Demo video URL' },
                { name: 'repository_url', type: 'text', label: 'Repository URL' },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'pricing_currency',
                  type: 'select',
                  options: ['USD', 'EUR', 'XAF', 'XOF', 'GNF'],
                  defaultValue: 'USD',
                },
                { name: 'featured_in_catalog', type: 'checkbox' },
                { name: 'sort_order', type: 'number', defaultValue: 0 },
              ],
            },
            {
              name: 'compliance_tags',
              type: 'text',
              hasMany: true,
            },
          ],
        },
        {
          label: 'Content',
          fields: [{ name: 'layout', type: 'blocks', localized: true, blocks: productBlocks }],
        },
        { label: 'SEO', fields: [seoField] },
      ],
    },
  ],
};
