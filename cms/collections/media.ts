import type { CollectionConfig } from 'payload';
import { anyone, authenticated } from '../access';

/**
 * Images stored in Vercel Blob (on disk locally). No cropping, focal point or
 * generated sizes: next/image resizes them when displayed.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Library' },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  upload: {
    crop: false,
    focalPoint: false,
    mimeTypes: ['image/*'],
  },
  fields: [{ name: 'alt', type: 'text', localized: true }],
};
