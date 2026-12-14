export interface Image {
  url: string | null;
  alt: string | null;
}

export interface Media {
  id: number;
  documentId?: string;
  name?: string | null;
  alternativeText?: string | null;
  caption?: string | null;
  width?: number | null;
  height?: number | null;
  formats?: Record<string, unknown> | null;
  hash?: string;
  ext?: string;
  mime?: string;
  size?: number;
  url: string;
  previewUrl?: string | null;
  provider?: string;
  provider_metadata?: Record<string, unknown> | null;
  folderPath?: string;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
  locale?: string | null;
}

export interface Link {
  id: number;
  text: string | null;
  URL: string | null;
  target: '_blank' | '_self' | '_parent' | '_top' | null;
}

export interface Button extends Link {
  variant?:
    | 'default'
    | 'outline'
    | 'ghost'
    | 'destructive'
    | 'secondary'
    | 'link';
}

export interface SocialLink {
  id: number;
  platform: 'x' | 'linkedin' | 'facebook' | 'github' | 'discord';
  URL: string;
  target: '_blank' | '_self' | '_parent' | '_top';
  label?: string | null;
}

export interface Logo {
  company: string | null;
  image: Media | null;
}

export interface SEO {
  metaTitle: string;
  metaDescription: string;
  metaImage: Media | null;
  keywords: string | null;
  metaRobots: string | null;
  structuredData: unknown | null;
  metaViewport: string | null;
  canonicalURL: string | null;
}

export interface FAQ {
  question: string | null;
  answer: string | null;
}

export interface Testimonial {
  id: number;
  quote: string | null;
  name: string | null;
  company: string | null;
  image: Media | null;
}

export interface Badge {
  text: string | null;
  variant: "grid" | "dot" | "bar" | "pricing";
}

export interface HeaderSection {
  badge: Badge | null;
  heading: string | null;
  sub_heading: string | null;
}

export interface FeatureCard {
  title: string;
  description: string;
  background_style: 'blue' | 'purple' | 'green';
}

export interface BentoGridItem {
  title: string;
  description: string;
  illustration: 'smart-simple-brilliant' | 'your-work-in-sync' | 'effortless-integration' | 'numbers-that-speak';
}

export interface PricingPlan {
  /**
   * Plan name (e.g. Starter, Professional, Enterprise).
   */
  name: string | null;
  description: string | null;
  /**
   * Prices are stored as text in the CMS; numbers are accepted too.
   */
  monthly_price: number | string | null;
  annual_price: number | string | null;
  /**
   * Visual style of the card. "dark" is the highlighted/primary card.
   */
  card_theme: 'light' | 'dark';
  /**
   * Simple list of plan features.
   */
  features?: string | string[] | null;
}

export type AppStatus = 'live' | 'pilot' | 'in_development' | 'coming_soon';

export interface App {
  id: number;
  name: string;
  slug: string;
  tagline: string;
  description?: string;
  logo?: Media | null;
  external_url?: string | null;
  site_url?: string | null;
  category: string;
  status?: AppStatus | null;
  price_from?: string | null;
  licence?: string | null;
  features?: string | null;
  is_saas: boolean;
  is_on_premise: boolean;
  is_hybrid: boolean;
  sort_order: number;
  featured: boolean;
}

export interface IndustryTag {
  id: number;
  name: string;
  icon_name?: string;
}

export interface DeliveryMode {
  id: number;
  title: string;
  description?: string;
  icon_name?: string;
  badge?: string;
}

export interface DashboardShowcaseFeature {
  /**
   * Title shown in the feature card.
   */
  title: string | null;
  /**
   * Short description for the feature card.
   */
  description: string | null;
  /**
   * Which dashboard image this feature controls.
   */
  image_slot: 'primary' | 'secondary' | 'tertiary';
}
