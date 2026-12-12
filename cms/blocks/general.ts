import type { Block } from 'payload';
import { buttonArray } from '../fields/link';
import { headerSection, headingFields } from '../fields/header-section';

export const Hero: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: 'Hero', plural: 'Heroes' },
  fields: [...headingFields, buttonArray('ctas', { label: 'Calls to action' })],
};

export const Cta: Block = {
  slug: 'cta',
  interfaceName: 'CtaBlock',
  labels: { singular: 'Call to action', plural: 'Calls to action' },
  fields: [...headingFields, buttonArray('ctas', { label: 'Calls to action' })],
};

export const Faq: Block = {
  slug: 'faq',
  interfaceName: 'FaqBlock',
  labels: { singular: 'FAQ', plural: 'FAQs' },
  fields: [...headingFields, { name: 'faqs', type: 'relationship', relationTo: 'faqs', hasMany: true }],
};

export const Story: Block = {
  slug: 'story',
  interfaceName: 'StoryBlock',
  labels: { singular: 'Story', plural: 'Stories' },
  fields: [
    {
      name: 'content',
      type: 'code',
      required: true,
      admin: { language: 'markdown', description: 'Markdown.' },
    },
  ],
};

export const Testimonials: Block = {
  slug: 'testimonials',
  interfaceName: 'TestimonialsBlock',
  labels: { singular: 'Testimonials', plural: 'Testimonials' },
  fields: [
    ...headingFields,
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'quote', type: 'textarea' },
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text' },
            { name: 'company', type: 'text' },
          ],
        },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
};

export const BentoGrid: Block = {
  slug: 'bento-grid',
  interfaceName: 'BentoGridBlock',
  labels: { singular: 'Bento grid', plural: 'Bento grids' },
  fields: [
    headerSection,
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        {
          name: 'illustration',
          type: 'select',
          options: [
            'smart-simple-brilliant',
            'your-work-in-sync',
            'effortless-integration',
            'numbers-that-speak',
          ],
        },
      ],
    },
  ],
};

export const PlatformFeatures: Block = {
  slug: 'documentation',
  interfaceName: 'PlatformFeaturesBlock',
  labels: { singular: 'Platform features', plural: 'Platform features' },
  fields: [
    headerSection,
    {
      name: 'cards',
      type: 'array',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        {
          name: 'background_style',
          type: 'select',
          options: ['blue', 'purple', 'green'],
          defaultValue: 'blue',
        },
      ],
    },
  ],
};

export const Pricing: Block = {
  slug: 'pricing',
  interfaceName: 'PricingBlock',
  labels: { singular: 'Pricing', plural: 'Pricing' },
  fields: [
    headerSection,
    {
      type: 'row',
      fields: [
        { name: 'frequency_toggle_label_monthly', type: 'text' },
        { name: 'frequency_toggle_label_yearly', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'price_unit_monthly',
          type: 'text',
          admin: { description: 'Shown under the price. Leave empty to hide.' },
        },
        { name: 'price_unit_yearly', type: 'text' },
      ],
    },
    {
      name: 'plans',
      type: 'array',
      fields: [
        { name: 'name', type: 'text' },
        { name: 'description', type: 'textarea' },
        {
          type: 'row',
          fields: [
            { name: 'monthly_price', type: 'text' },
            { name: 'annual_price', type: 'text' },
            {
              name: 'card_theme',
              type: 'select',
              options: ['light', 'dark'],
              defaultValue: 'light',
            },
          ],
        },
        { name: 'features', type: 'textarea', admin: { description: 'One feature per line.' } },
      ],
    },
  ],
};

export const DeliveryModel: Block = {
  slug: 'delivery-model',
  interfaceName: 'DeliveryModelBlock',
  labels: { singular: 'Delivery model', plural: 'Delivery models' },
  fields: [
    headerSection,
    {
      name: 'modes',
      type: 'array',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'text' },
        {
          type: 'row',
          fields: [
            { name: 'icon_name', type: 'text' },
            { name: 'badge', type: 'text' },
          ],
        },
      ],
    },
  ],
};

export const SocialProof: Block = {
  slug: 'social-proof',
  interfaceName: 'SocialProofBlock',
  labels: { singular: 'Social proof', plural: 'Social proof' },
  fields: [headerSection, { name: 'logos', type: 'relationship', relationTo: 'logos', hasMany: true }],
};

export const EcosystemShowcase: Block = {
  slug: 'ecosystem-showcase',
  interfaceName: 'EcosystemShowcaseBlock',
  labels: { singular: 'Ecosystem showcase', plural: 'Ecosystem showcases' },
  fields: [
    { name: 'label', type: 'text' },
    headerSection,
    {
      name: 'industries',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text' },
            { name: 'icon_name', type: 'text' },
          ],
        },
      ],
    },
    { name: 'logos', type: 'relationship', relationTo: 'logos', hasMany: true },
  ],
};
