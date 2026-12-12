import type { CollectionConfig } from 'payload';
import { anyone, authenticated } from '../access';
import { revalidateContentHooks } from '../hooks/revalidate';

/** Company and partner logos, shared by the navbar, footer and logo walls. */
export const Logos: CollectionConfig = {
  slug: 'logos',
  hooks: revalidateContentHooks,
  admin: { useAsTitle: 'company', group: 'Library' },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  fields: [
    { name: 'company', type: 'text', required: true },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
  ],
};
