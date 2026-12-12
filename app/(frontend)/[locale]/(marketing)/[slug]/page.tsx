import type { Metadata } from 'next';
import { generatePageStaticParams } from '@/lib/static-params';
import { CmsPage, getCmsPageMetadata } from '../_components/cms-page';

interface PageProps {
  params: Promise<{ slug: string; locale: string }>;
}

export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, locale } = await params;
  return getCmsPageMetadata(locale, slug);
}

export default async function DynamicPage({ params }: Readonly<PageProps>) {
  const { slug, locale } = await params;
  return <CmsPage locale={locale} slug={slug} />;
}

export async function generateStaticParams() {
  return generatePageStaticParams();
}
