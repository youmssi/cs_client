import type { GlobalConfig } from 'payload';
import { anyone, authenticated } from '../access';
import { buttonArray, linkArray } from '../fields/link';
import { seoField } from '../fields/seo';
import { revalidateGlobalAfterChange } from '../hooks/revalidate';

/** Site-wide settings: default SEO, navbar and footer. */
export const Site: GlobalConfig = {
  slug: 'site',
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  label: 'Site',
  admin: { group: 'Content' },
  access: { read: anyone, update: authenticated },
  fields: [
    {
      type: 'tabs',
      tabs: [
        { label: 'SEO', fields: [seoField] },
        {
          label: 'Navbar',
          fields: [
            {
              name: 'navbar',
              type: 'group',
              localized: true,
              fields: [
                { name: 'logo', type: 'relationship', relationTo: 'logos' },
                linkArray('left_items', { label: 'Links' }),
                buttonArray('right_items', { label: 'Buttons' }),
              ],
            },
          ],
        },
        {
          label: 'Footer',
          fields: [
            {
              name: 'footer',
              type: 'group',
              localized: true,
              fields: [
                { name: 'logo', type: 'relationship', relationTo: 'logos' },
                { name: 'description', type: 'textarea' },
                { name: 'copyright', type: 'text' },
                linkArray('internal_links'),
                linkArray('policy_links'),
                {
                  name: 'social_links',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'platform',
                          type: 'select',
                          options: ['linkedin', 'facebook', 'x', 'github', 'discord'],
                          required: true,
                        },
                        { name: 'url', type: 'text', label: 'URL', required: true },
                        { name: 'label', type: 'text' },
                      ],
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'contact_email', type: 'email' },
                    { name: 'contact_phones', type: 'text' },
                    { name: 'cities', type: 'text' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
