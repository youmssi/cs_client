import type { AppCatalogBlock } from '@/types';
import { ANCHORS } from '@/lib/constants';
import { BrillanceBadge } from '@/components/brillance/badge';
import { JsonLd } from '@/components/seo/json-ld';
import BlurText from '@/components/reactbits/blur-text';
import { AppMap } from '@/components/apps/app-map';
import { getUiMessages } from '@/lib/messages';
import { SITE_URL } from '@/lib/site-url';

/** Page links are paths on this site (`/apps/…`); the rest are absolute. */
function isInternal(url: string): boolean {
  return url.startsWith('/') && !url.startsWith('//');
}

export function AppCatalog({ header_section, apps, locale }: Readonly<AppCatalogBlock & { locale?: string }>) {
  if (!apps || apps.length === 0) return null;

  const messages = getUiMessages(locale).catalog;
  const urlOf = (url?: string | null) => (url && isInternal(url) ? `${SITE_URL}/${locale}${url}` : url || undefined);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: apps.map((app, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: app.name,
      description: app.tagline,
      url: urlOf(app.external_url) ?? urlOf(app.site_url),
    })),
  };

  return (
    <section id={ANCHORS.APPS_CATALOG} className="w-full flex justify-center border-b border-brand-ink/12">
      <JsonLd data={jsonLd} />
      <div className="w-full max-w-[1160px] px-4 md:px-8 py-16 md:py-20 flex flex-col items-center gap-10 md:gap-14">
        <div className="max-w-[640px] flex flex-col items-center gap-4 text-center">
          {header_section?.badge?.text ? (
            <BrillanceBadge iconVariant={header_section.badge.variant ?? 'grid'} text={header_section.badge.text} />
          ) : null}
          {header_section?.heading ? (
            <h2 className="text-brand-dark text-3xl md:text-5xl font-semibold leading-tight tracking-tight">
              <BlurText text={header_section.heading} animateBy="words" direction="top" className="justify-center" />
            </h2>
          ) : null}
          {header_section?.sub_heading ? (
            <p className="text-brand-text text-base leading-7">{header_section.sub_heading}</p>
          ) : null}
        </div>

        <AppMap apps={apps} messages={messages} />
      </div>
    </section>
  );
}
