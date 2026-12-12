import type { CollectionConfig } from 'payload';
import { anyone, authenticated } from '../access';
import { pageBlocks } from '../blocks';
import { seoField } from '../fields/seo';
import { slugField } from '../fields/slug';
import { revalidateContentHooks } from '../hooks/revalidate';

/** Site pages (home, story, apps, privacy, terms…), built from blocks. */
export const Pages: CollectionConfig = {
  slug: 'pages',
  hooks: revalidateContentHooks,
  admin: { useAsTitle: 'slug', defaultColumns: ['slug', 'updatedAt'], group: 'Content' },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  fields: [
    slugField,
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [{ name: 'layout', type: 'blocks', localized: true, blocks: pageBlocks }],
        },
        { label: 'SEO', fields: [seoField] },
      ],
    },
  ],
};
