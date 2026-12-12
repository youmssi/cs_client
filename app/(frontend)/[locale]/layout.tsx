import type { Metadata } from 'next';
import { HydrateClient, getCaller } from '@/trpc/server';
import { ErrorBoundary } from 'react-error-boundary';
import { LayoutContent } from '@/components/layout-content';
import { ErrorView } from '@/components/state-views';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { TRPCReactProvider } from '@/trpc/client';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { AppProvider } from '@/providers';
import type { Global } from '@/types';
import { generateLocaleStaticParams } from '@/lib/static-params';
import { COMPANY, DEFAULT_METADATA, OG_LOCALE_MAP, getLocalizedMetadata } from '@/lib/constants';
import { envClient } from '@/lib/env.client';
import { getUiMessages } from '@/lib/messages';
import { JsonLd } from '@/components/seo/json-ld';
import { SITE_URL } from '@/lib/site-url';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  return generateLocaleStaticParams();
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const fallback = getLocalizedMetadata(locale);

  return {
    title: {
      default: `${DEFAULT_METADATA.SITE_NAME} — ${fallback.TITLE}`,
      template: `%s — ${DEFAULT_METADATA.SITE_NAME}`,
    },
    description: fallback.DESCRIPTION,
    keywords: [...fallback.KEYWORDS],
    openGraph: {
      siteName: DEFAULT_METADATA.SITE_NAME,
      type: 'website',
      locale: OG_LOCALE_MAP[locale] ?? locale,
    },
    twitter: {
      card: 'summary_large_image',
    },
  };
}

export default async function LocaleLayout({ children, params }: Readonly<LocaleLayoutProps>) {
  const { locale } = await params;

  const caller = await getCaller();
  let globalData: Global = { seo: null, navbar: null, footer: null, localizations: [] };

  try {
    globalData = await caller.comingSoon.getGlobal({ locale: locale });
  } catch {
    console.warn(`Global data not found for locale: ${locale}`);
  }

  const socialLinks = globalData.footer?.social_media_links ?? [];
  const logoUrl = globalData.navbar?.logo?.image?.url
    ? (globalData.navbar.logo.image.url.startsWith('http')
        ? globalData.navbar.logo.image.url
        : `${SITE_URL}${globalData.navbar.logo.image.url}`)
    : `${SITE_URL}/mrvin100.svg`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: DEFAULT_METADATA.SITE_NAME,
        legalName: COMPANY.LEGAL_NAME,
        taxID: COMPANY.TAX_ID,
        identifier: COMPANY.RCCM,
        url: SITE_URL,
        email: envClient.NEXT_PUBLIC_CONTACT_EMAIL,
        address: {
          '@type': 'PostalAddress',
          streetAddress: COMPANY.ADDRESS.STREET,
          addressLocality: `${COMPANY.ADDRESS.DISTRICT}, ${COMPANY.ADDRESS.CITY}`,
          addressCountry: COMPANY.ADDRESS.COUNTRY,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: envClient.NEXT_PUBLIC_CONTACT_EMAIL,
          availableLanguage: ['fr', 'en'],
        },
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
        },
        sameAs: socialLinks.map((l) => l.URL).filter(Boolean),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: DEFAULT_METADATA.SITE_NAME,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: locale,
      },
    ],
  };

  return (
    <TRPCReactProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <NuqsAdapter>
          <AppProvider>
            <HydrateClient>
              <ErrorBoundary fallback={<ErrorView message={getUiMessages(locale).pageError} />}>
                <LayoutContent globalData={globalData} locale={locale}>
                  {children}
                </LayoutContent>
              </ErrorBoundary>
            </HydrateClient>
          </AppProvider>
        </NuqsAdapter>
        <Toaster />
      </ThemeProvider>
      <JsonLd data={jsonLd} />
    </TRPCReactProvider>
  );
}
