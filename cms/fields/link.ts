import type { Field } from 'payload';

const TARGETS = ['_self', '_blank', '_parent', '_top'] as const;

const BUTTON_VARIANTS = ['default', 'outline', 'ghost', 'destructive', 'secondary', 'link'] as const;

/** Text, URL and target of a link. */
export const linkFields: Field[] = [
  {
    type: 'row',
    fields: [
      { name: 'text', type: 'text', admin: { width: '40%' } },
      { name: 'url', type: 'text', label: 'URL', admin: { width: '40%' } },
      {
        name: 'target',
        type: 'select',
        options: [...TARGETS],
        admin: { width: '20%' },
      },
    ],
  },
];

/** A link rendered as a button. */
export const buttonFields: Field[] = [
  ...linkFields,
  { name: 'variant', type: 'select', options: [...BUTTON_VARIANTS], defaultValue: 'default' },
];

export function linkArray(name: string, options: { label?: string } = {}): Field {
  return { name, type: 'array', label: options.label, fields: linkFields };
}

export function buttonArray(name: string, options: { label?: string } = {}): Field {
  return { name, type: 'array', label: options.label, fields: buttonFields };
}

export function buttonGroup(name: string): Field {
  return { name, type: 'group', fields: buttonFields };
}
