import type { Field } from 'payload';

/** Badge, heading and sub-heading shown above a section. */
export const headerSection: Field = {
  name: 'header_section',
  type: 'group',
  fields: [
    {
      name: 'badge',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'text', type: 'text' },
            {
              name: 'variant',
              type: 'select',
              options: ['grid', 'dot', 'bar', 'pricing'],
              defaultValue: 'grid',
            },
          ],
        },
      ],
    },
    { name: 'heading', type: 'text' },
    { name: 'sub_heading', type: 'textarea' },
  ],
};

/** Heading and sub-heading at the top level of a block. */
export const headingFields: Field[] = [
  { name: 'heading', type: 'text' },
  { name: 'sub_heading', type: 'textarea' },
];
