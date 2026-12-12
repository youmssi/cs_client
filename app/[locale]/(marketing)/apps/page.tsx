import type { Metadata } from 'next';
import { CmsPage, getCmsPageMetadata } from '../_components/cms-page';

/**
 * The apps list is the CMS page "apps". It has its own route, rather than
 * going through [slug], so that its files (share image) are not shadowed
 * by apps/[product].
 */
const SLUG = 'apps';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return getCmsPageMetadata(locale, SLUG);
}

export default async function AppsPage({ params }: Readonly<PageProps>) {
  const { locale } = await params;
  return <CmsPage locale={locale} slug={SLUG} />;
}
