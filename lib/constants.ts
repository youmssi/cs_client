/**
 * Centralized constants for routes, cache tags, endpoints, and metadata
 */

export const ROUTES = {
  HOME: '/',
} as const;

/**
 * Section anchor IDs — used as `id` attributes on sections and as `href` targets.
 * Always reference these instead of hardcoding strings.
 */
export const ANCHORS = {
  HERO: 'hero',
  HOW_IT_WORKS: 'how-it-works',
  PRICING: 'pricing',
  CUSTOM_PROJECT: 'custom-project',
  TESTIMONIALS: 'testimonials',
  FAQ: 'faq',
  CONTACT: 'contact',
  APPS_CATALOG: 'apps-catalog',
  ECOSYSTEM: 'ecosystem',
} as const;

export type AnchorId = typeof ANCHORS[keyof typeof ANCHORS];

/**
 * Default metadata values
 */

export const DEFAULT_METADATA = {
  SITE_NAME: 'MRVIN100',
};

/**
 * Fallback title, description and keywords per locale, used when a page
 * has no SEO fields in the CMS. Titles carry no brand suffix: the locale
 * layout's title template appends it.
 */
export const LOCALIZED_METADATA = {
  fr: {
    TITLE: "L'ingénierie enterprise pour l'Afrique",
    DESCRIPTION:
      "Équipes d'ingénierie de classe mondiale alignées avec les réalités de votre entreprise africaine. Développeurs dédiés, SDM et garantie de remplacement en 72 h.",
    KEYWORDS: [
      'ingénierie logicielle Afrique',
      'développeurs dédiés',
      'équipe de développement Guinée',
      'équipe de développement Cameroun',
      'logiciels pour entreprises africaines',
    ],
    PAGES: {
      story: 'Notre histoire',
      apps: 'Nos solutions',
      privacy: 'Politique de confidentialité',
      terms: 'Mentions légales et conditions',
    },
  },
  en: {
    TITLE: 'Enterprise engineering for Africa',
    DESCRIPTION:
      'World-class engineering teams aligned with African enterprise operations. Dedicated developers, a service delivery manager and a 72-hour replacement guarantee.',
    KEYWORDS: [
      'software engineering Africa',
      'dedicated developers',
      'development team Guinea',
      'development team Cameroon',
      'enterprise software Africa',
    ],
    PAGES: {
      story: 'Our story',
      apps: 'Our solutions',
      privacy: 'Privacy policy',
      terms: 'Legal notice and terms',
    },
  },
} as const satisfies Record<
  string,
  { TITLE: string; DESCRIPTION: string; KEYWORDS: readonly string[]; PAGES: Record<string, string> }
>;

/**
 * API Endpoints
 * Using /clean endpoints for optimized, type-safe responses
 */

export const API_ENDPOINTS = {
  GLOBAL: '/api/global/clean',
  PAGE: '/api/page/clean',
  FAQS: '/api/faqs/clean',
  LOGOS: '/api/logos/clean',
  LOCALES: '/api/i18n/locales',
  PRODUCT_PAGE: '/api/product-page/clean',
  PRODUCT_PAGE_LIST: '/api/product-page/list-clean',
} as const;

/**
 * Supported locales — must match Strapi i18n configuration.
 * When adding a new locale in Strapi, add it here too.
 * First entry = default locale (must match isDefault:true in Strapi).
 */
export const LOCALES = ['fr', 'en'] as const;
export type Locale = typeof LOCALES[number];
export const DEFAULT_LOCALE = LOCALES[0];

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Fallback metadata for a locale; unknown locales get the default locale's. */
export function getLocalizedMetadata(locale: string) {
  return LOCALIZED_METADATA[isLocale(locale) ? locale : DEFAULT_LOCALE];
}

/** Fallback title for a CMS page: its known name, else the slug in words. */
export function getPageFallbackTitle(locale: string, slug: string): string {
  const pages: Record<string, string> = getLocalizedMetadata(locale).PAGES;
  if (pages[slug]) return pages[slug];
  const words = slug.replace(/[-_]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export const OG_LOCALE_MAP: Record<string, string> = {
  fr: 'fr_FR',
  en: 'en_US',
};

/**
 * Default accent color for product-page blocks when a ProductPage entry
 * has no `accent_color` set. Kept here so a rebrand only edits one file.
 */
export const DEFAULT_PRODUCT_ACCENT = '#50B8D9';
