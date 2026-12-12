import type { CollectionConfig } from 'payload';
import { anyone, authenticated } from '../access';

/** Company and partner logos, shared by the navbar, footer and logo walls. */
export const Logos: CollectionConfig = {
  slug: 'logos',
  admin: { useAsTitle: 'company', group: 'Library' },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  fields: [
    { name: 'company', type: 'text', required: true },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
  ],
};
