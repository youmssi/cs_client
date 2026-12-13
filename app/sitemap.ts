import type { MetadataRoute } from 'next';
import { listCmsPages } from '@/lib/static-params';
import { getCaller } from '@/trpc/server';
import { LOCALES, DEFAULT_LOCALE } from '@/lib/constants';
import { SITE_URL } from '@/lib/site-url';

// Regenerated at most every hour; the CMS reads behind it are also cleared
// whenever content is saved in the admin (cache tag "cms").
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

  // Home pages — one entry per locale + x-default
  const homeAlternates = {
    ...Object.fromEntries(LOCALES.map((loc) => [loc, `${SITE_URL}/${loc}`])),
    'x-default': `${SITE_URL}/${DEFAULT_LOCALE}`,
  };

  const homeEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 1.0,
    alternates: { languages: homeAlternates },
  }));

  // CMS pages
  const dynamicEntries: MetadataRoute.Sitemap = [];
  try {
    const allPageParams = await listCmsPages();

    // Group slugs by the locales that actually have them
    const bySlug = new Map<string, Set<string>>();
    for (const { locale, slug } of allPageParams) {
      if (slug === 'home') continue;
      if (!bySlug.has(slug)) bySlug.set(slug, new Set());
      bySlug.get(slug)!.add(locale);
    }

    for (const [slug, localeSet] of bySlug.entries()) {
      const locales = [...localeSet];

      // x-default → default locale if translated, otherwise first available locale
      const xDefault = locales.includes(DEFAULT_LOCALE) ? DEFAULT_LOCALE : locales[0];

      const langAlternates = {
        ...Object.fromEntries(locales.map((loc) => [loc, `${SITE_URL}/${loc}/${slug}`])),
        'x-default': `${SITE_URL}/${xDefault}/${slug}`,
      };

      for (const locale of locales) {
        dynamicEntries.push({
          url: `${SITE_URL}/${locale}/${slug}`,
          lastModified: new Date(),
          changeFrequency: 'weekly' as const,
          priority: 0.8,
          alternates: { languages: langAlternates },
        });
      }
    }
  } catch (error) {
    // CMS unreachable — serve home pages only, log for monitoring
    console.error('[sitemap] Failed to fetch CMS pages:', error);
  }

  // Product landing pages — /apps/[product] per locale
  const productEntries: MetadataRoute.Sitemap = [];
  try {
    const caller = await getCaller();
    const bySlug = new Map<string, Set<string>>();
    for (const locale of LOCALES) {
      try {
        const products = await caller.comingSoon.getProductPages({ locale });
        for (const product of products ?? []) {
          if (!product?.slug) continue;
          if (!bySlug.has(product.slug)) bySlug.set(product.slug, new Set());
          bySlug.get(product.slug)!.add(locale);
        }
      } catch (err) {
        const message = err instanceof Error ? err.stack ?? err.message : String(err);
        console.error(`[sitemap] Failed to fetch product pages for locale '${locale}':`, message);
      }
    }

    for (const [slug, localeSet] of bySlug.entries()) {
      const locales = [...localeSet];
      const xDefault = locales.includes(DEFAULT_LOCALE) ? DEFAULT_LOCALE : locales[0];
      const langAlternates = {
        ...Object.fromEntries(locales.map((loc) => [loc, `${SITE_URL}/${loc}/apps/${slug}`])),
        'x-default': `${SITE_URL}/${xDefault}/apps/${slug}`,
      };
      for (const locale of locales) {
        productEntries.push({
          url: `${SITE_URL}/${locale}/apps/${slug}`,
          lastModified: new Date(),
          changeFrequency: 'weekly' as const,
          priority: 0.9,
          alternates: { languages: langAlternates },
        });
      }
    }
  } catch (error) {
    console.error('[sitemap] Failed to fetch product pages:', error);
  }

  return [...homeEntries, ...dynamicEntries, ...productEntries];
}
