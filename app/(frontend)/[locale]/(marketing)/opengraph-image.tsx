import { getCaller } from '@/trpc/server';
import { DEFAULT_METADATA, getLocalizedMetadata } from '@/lib/constants';
import { renderShareImage, SHARE_IMAGE_CONTENT_TYPE, SHARE_IMAGE_SIZE } from '@/features/share-image';

export const alt = DEFAULT_METADATA.SITE_NAME;
export const size = SHARE_IMAGE_SIZE;
export const contentType = SHARE_IMAGE_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const fallback = getLocalizedMetadata(locale);
  const caller = await getCaller();
  const page = await caller.comingSoon.getPageBySlug({ slug: 'home', locale }).catch(() => null);

  return renderShareImage({
    title: page?.seo?.metaTitle || fallback.TITLE,
    description: page?.seo?.metaDescription || fallback.DESCRIPTION,
  });
}
