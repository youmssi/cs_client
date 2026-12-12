import type { Block } from 'payload';
import { buttonGroup } from '../fields/link';
import { headerSection } from '../fields/header-section';

const ctaFields = [buttonGroup('primary_cta'), buttonGroup('secondary_cta')];

export const ProductHero: Block = {
  slug: 'product-hero',
  interfaceName: 'ProductHeroBlock',
  labels: { singular: 'Product hero', plural: 'Product heroes' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text' },
    { name: 'sub_heading', type: 'textarea' },
    ...ctaFields,
    { name: 'preview_image', type: 'upload', relationTo: 'media' },
    { name: 'preview_video_url', type: 'text', label: 'Preview video URL' },
    { name: 'show_status_pill', type: 'checkbox', defaultValue: true },
  ],
};

export const StatsBar: Block = {
  slug: 'stats-bar',
  interfaceName: 'StatsBarBlock',
  labels: { singular: 'Stats bar', plural: 'Stats bars' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    {
      name: 'items',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'value', type: 'text', required: true },
            { name: 'unit', type: 'text' },
            { name: 'icon_name', type: 'text' },
          ],
        },
        { name: 'label', type: 'text' },
      ],
    },
  ],
};

export const FeatureDeepDive: Block = {
  slug: 'feature-deep-dive',
  interfaceName: 'FeatureDeepDiveBlock',
  labels: { singular: 'Feature deep dive', plural: 'Feature deep dives' },
  fields: [
    headerSection,
    {
      name: 'features',
      type: 'array',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'bullets', type: 'textarea', admin: { description: 'One per line.' } },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'accent_quote', type: 'text' },
      ],
    },
  ],
};

export const TechStack: Block = {
  slug: 'tech-stack',
  interfaceName: 'TechStackBlock',
  labels: { singular: 'Tech stack', plural: 'Tech stacks' },
  fields: [
    headerSection,
    {
      name: 'groups',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'items', type: 'textarea', admin: { description: 'One item per line.' } },
      ],
    },
  ],
};

export const CompareSlider: Block = {
  slug: 'compare-slider',
  interfaceName: 'CompareSliderBlock',
  labels: { singular: 'Compare slider', plural: 'Compare sliders' },
  fields: [
    headerSection,
    {
      name: 'pairs',
      type: 'array',
      fields: [
        { name: 'title', type: 'text' },
        {
          type: 'row',
          fields: [
            { name: 'before_image', type: 'upload', relationTo: 'media' },
            { name: 'after_image', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'before_label', type: 'text', defaultValue: 'Before' },
            { name: 'after_label', type: 'text', defaultValue: 'After' },
          ],
        },
      ],
    },
  ],
};

export const UseCases: Block = {
  slug: 'use-cases',
  interfaceName: 'UseCasesBlock',
  labels: { singular: 'Use cases', plural: 'Use cases' },
  fields: [
    headerSection,
    {
      name: 'cases',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'persona_label', type: 'text', required: true },
            { name: 'icon_name', type: 'text' },
          ],
        },
        { name: 'description', type: 'textarea' },
        { name: 'bullets', type: 'textarea', admin: { description: 'One per line.' } },
      ],
    },
  ],
};

export const ProductCtaFinal: Block = {
  slug: 'product-cta-final',
  interfaceName: 'ProductCtaFinalBlock',
  labels: { singular: 'Product final call to action', plural: 'Product final calls to action' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text' },
    { name: 'sub_heading', type: 'textarea' },
    ...ctaFields,
  ],
};
