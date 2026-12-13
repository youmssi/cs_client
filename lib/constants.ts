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

/** Legal identity of the publisher, as registered (company reference). */
export const COMPANY = {
  LEGAL_NAME: 'MRVIN100 SARLU',
  RCCM: 'GN.TCC.2026.B.14483',
  TAX_ID: '814824199',
  ADDRESS: {
    STREET: 'Kaporo Rails',
    DISTRICT: 'Ratoma',
    CITY: 'Conakry',
    COUNTRY: 'GN',
  },
} as const;

/**
 * Fallback title, description and keywords per locale, used when a page
 * has no SEO fields in the CMS. Titles carry no brand suffix: the locale
 * layout's title template appends it.
 */
export const LOCALIZED_METADATA = {
  fr: {
    TITLE: "L'ingénierie d'entreprise pour l'Afrique",
    DESCRIPTION:
      "Équipes d'ingénierie de classe mondiale alignées avec les réalités de votre entreprise africaine. Développeurs dédiés, Success Delivery Manager (SDM) et garantie de remplacement en 72 h.",
    KEYWORDS: [
      'ingénierie logicielle Afrique',
      'développeurs dédiés',
      'équipe de développement Guinée',
      'équipe de développement Afrique',
      'logiciels pour entreprises africaines',
    ],
    PAGES: {
      story: 'Notre histoire',
      apps: 'Nos solutions',
      privacy: 'Politique de confidentialité',
      terms: 'Conditions générales',
    },
  },
  en: {
    TITLE: 'Enterprise engineering for Africa',
    DESCRIPTION:
      'World-class engineering teams aligned with African enterprise operations. Dedicated developers, a Success Delivery Manager (SDM) and a 72-hour replacement guarantee.',
    KEYWORDS: [
      'software engineering Africa',
      'dedicated developers',
      'development team Guinea',
      'development team Africa',
      'enterprise software Africa',
    ],
    PAGES: {
      story: 'Our story',
      apps: 'Our solutions',
      privacy: 'Privacy policy',
      terms: 'Terms of service',
    },
  },
} as const satisfies Record<
  string,
  { TITLE: string; DESCRIPTION: string; KEYWORDS: readonly string[]; PAGES: Record<string, string> }
>;

/**
 * Supported locales, for the site and the CMS (payload.config.ts).
 * First entry = default locale.
 */
export const LOCALES = ['fr', 'en'] as const;
export type Locale = typeof LOCALES[number];
export const DEFAULT_LOCALE = LOCALES[0];

/** Reference currency of every price list (company decision D5). */
export const PRICE_CURRENCY = 'USD';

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
