import type { Block } from 'payload';
import {
  BentoGrid,
  Cta,
  DeliveryModel,
  EcosystemShowcase,
  Faq,
  Hero,
  PlatformFeatures,
  Pricing,
  SocialProof,
  Story,
  Testimonials,
} from './general';
import { AppCatalog, CustomBudget, DashboardShowcase, ProductGrid } from './marketing';
import {
  CompareSlider,
  FeatureDeepDive,
  ProductCtaFinal,
  ProductHero,
  StatsBar,
  TechStack,
  UseCases,
} from './product';

/** Blocks available on site pages, in the order editors see them. */
export const pageBlocks: Block[] = [
  Hero,
  DashboardShowcase,
  SocialProof,
  BentoGrid,
  PlatformFeatures,
  Pricing,
  Testimonials,
  Faq,
  Cta,
  Story,
  CustomBudget,
  AppCatalog,
  EcosystemShowcase,
  DeliveryModel,
  ProductGrid,
];

/** Blocks available on product pages. */
export const productBlocks: Block[] = [
  ProductHero,
  StatsBar,
  FeatureDeepDive,
  TechStack,
  CompareSlider,
  UseCases,
  ProductCtaFinal,
  Hero,
  Cta,
  Faq,
  Testimonials,
  BentoGrid,
  Pricing,
  DeliveryModel,
  SocialProof,
  EcosystemShowcase,
  PlatformFeatures,
  Story,
];
