import type { SEO } from '@/types/components';
import { OG_LOCALE_MAP, LOCALES, DEFAULT_LOCALE } from '@/lib/constants';

interface MetadataOptions {
  locale?: string;
  localizations?: Array<{ locale: string }>;
  slug?: string;
  siteUrl?: string;
}

function buildPageUrl(siteUrl: string, locale: string, slug?: string): string {
  const path = !slug || slug === 'home' ? '' : `/${slug}`;
  return `${siteUrl}/${locale}${path}`;
}

/** The production site, also recognised from previews and local runs. */
const PRODUCTION_HOSTS = ['mrvin100.de', 'www.mrvin100.de'];

/**
 * A canonical URL from the CMS only wins when it points to another site.
 * On this site the canonical must carry the locale, so it is always built
 * from the locale and slug (older CMS entries hold unlocalized URLs).
 */
function pickCanonical(cmsCanonical: string | null | undefined, siteUrl: string): string | undefined {
  if (!cmsCanonical) return undefined;
  try {
    const ownHosts = new Set([new URL(siteUrl).host, ...PRODUCTION_HOSTS]);
    return ownHosts.has(new URL(cmsCanonical).host) ? undefined : cmsCanonical;
  } catch {
    return undefined;
  }
}

/**
 * Builds page metadata from the CMS SEO fields. The share image is not set
 * here: each route segment renders its own with an `opengraph-image` file.
 */
export const generateMetadataObject = (
  seo: SEO | null | undefined,
  defaults: { title: string; description: string },
  options?: MetadataOptions,
) => {
  const { locale, localizations, slug, siteUrl = 'https://mrvin100.de' } = options ?? {};

  const title = seo?.metaTitle || defaults.title;
  const description = seo?.metaDescription || defaults.description;

  const canonical = pickCanonical(seo?.canonicalURL, siteUrl) ?? (locale ? buildPageUrl(siteUrl, locale, slug) : undefined);

  const ogLocale = locale ? (OG_LOCALE_MAP[locale] ?? locale) : undefined;
  const alternateOgLocales = locale
    ? LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE_MAP[l] ?? l)
    : [];

  const allLocalizations = localizations ?? [];
  const languages: Record<string, string> = {};
  if (locale) {
    languages[locale] = buildPageUrl(siteUrl, locale, slug);
    for (const loc of allLocalizations) {
      if (loc.locale !== locale) {
        languages[loc.locale] = buildPageUrl(siteUrl, loc.locale, slug);
      }
    }
    // Always include both known locales even if CMS doesn't return localizations
    for (const l of LOCALES) {
      if (!(l in languages)) {
        languages[l] = buildPageUrl(siteUrl, l, slug);
      }
    }
    // x-default points to the default locale
    languages['x-default'] = buildPageUrl(siteUrl, DEFAULT_LOCALE, slug);
  }

  return {
    title,
    description,
    keywords: seo?.keywords
      ? seo.keywords.split(',').map((k) => k.trim()).filter(Boolean)
      : undefined,
    robots: seo?.metaRobots || 'index, follow',
    openGraph: {
      title,
      description,
      url: canonical,
      locale: ogLocale,
      alternateLocale: alternateOgLocales.length ? alternateOgLocales : undefined,
    },
    twitter: {
      card: 'summary_large_image' as const,
      title,
      description,
    },
    alternates: {
      canonical,
      languages: Object.keys(languages).length ? languages : undefined,
    },
  };
};

interface WebPageJsonLdInput {
  siteUrl: string;
  locale: string;
  slug?: string;
  title: string;
  description: string;
}

/** schema.org WebPage for a localized page, linked to the site-wide graph. */
export function buildWebPageJsonLd({ siteUrl, locale, slug, title, description }: WebPageJsonLdInput) {
  const url = buildPageUrl(siteUrl, locale, slug);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
  };
}
