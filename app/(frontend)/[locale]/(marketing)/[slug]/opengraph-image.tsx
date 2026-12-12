import { DEFAULT_METADATA } from '@/lib/constants';
import { renderPageShareImage, SHARE_IMAGE_CONTENT_TYPE, SHARE_IMAGE_SIZE } from '@/features/share-image';

export const alt = DEFAULT_METADATA.SITE_NAME;
export const size = SHARE_IMAGE_SIZE;
export const contentType = SHARE_IMAGE_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  return renderPageShareImage(locale, slug);
}
