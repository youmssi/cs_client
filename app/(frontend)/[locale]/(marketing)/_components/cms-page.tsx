import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ErrorBoundary } from 'react-error-boundary';
import { ErrorView } from '@/components/state-views';
import { PageContent } from '@/components/page-content';
import { JsonLd } from '@/components/seo/json-ld';
import { HydrateClient, getCaller } from '@/trpc/server';
import { buildWebPageJsonLd, generateMetadataObject } from '@/lib/metadata';
import { getLocalizedMetadata, getPageFallbackTitle } from '@/lib/constants';
import { getUiMessages } from '@/lib/messages';

const getCmsPage = cache(async (slug: string, locale: string) => {
  const caller = await getCaller();
  return caller.comingSoon.getPageBySlug({ slug, locale });
});

function fallbackFor(locale: string, slug: string) {
  return {
    title: getPageFallbackTitle(locale, slug),
    description: getLocalizedMetadata(locale).DESCRIPTION,
  };
}

export async function getCmsPageMetadata(locale: string, slug: string): Promise<Metadata> {
  const fallback = fallbackFor(locale, slug);
  try {
    const page = await getCmsPage(slug, locale);
    return generateMetadataObject(page?.seo, fallback, {
      locale,
      localizations: page?.localizations ?? [],
      slug,
    });
  } catch {
    return fallback;
  }
}

/** A page whose sections all come from the CMS page with this slug. */
export async function CmsPage({ locale, slug }: Readonly<{ locale: string; slug: string }>) {
  let page = null;
  try {
    page = await getCmsPage(slug, locale);
  } catch (error) {
    console.warn(`[CmsPage] Failed to load page ${slug} for locale ${locale}:`, error instanceof Error ? error.message : error);
  }

  if (!page) notFound();

  const fallback = fallbackFor(locale, slug);
  const jsonLd = buildWebPageJsonLd({
    locale,
    slug,
    title: page.seo?.metaTitle || fallback.title,
    description: page.seo?.metaDescription || fallback.description,
  });

  return (
    <HydrateClient>
      <JsonLd data={jsonLd} />
      <ErrorBoundary fallback={<ErrorView message={getUiMessages(locale).pageError} />}>
        <main>
          <PageContent page={page} locale={locale} />
        </main>
      </ErrorBoundary>
    </HydrateClient>
  );
}
