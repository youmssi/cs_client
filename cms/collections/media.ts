import type { CollectionConfig } from 'payload';
import { anyone, authenticated } from '../access';

/**
 * Images stored in R2. Workers cannot run sharp, so there is no cropping,
 * focal point or generated sizes: images are resized when displayed.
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
