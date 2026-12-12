import type { CollectionConfig } from 'payload';
import { anyone, authenticated } from '../access';
import { revalidateContentHooks } from '../hooks/revalidate';

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  hooks: revalidateContentHooks,
  labels: { singular: 'FAQ', plural: 'FAQs' },
  admin: { useAsTitle: 'question', group: 'Library' },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  fields: [
    { name: 'question', type: 'text', required: true, localized: true },
    { name: 'answer', type: 'textarea', required: true, localized: true },
  ],
};
