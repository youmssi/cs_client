import { DEFAULT_METADATA } from '@/lib/constants';
import { renderPageShareImage, SHARE_IMAGE_CONTENT_TYPE, SHARE_IMAGE_SIZE } from '@/features/share-image';

export const alt = DEFAULT_METADATA.SITE_NAME;
export const size = SHARE_IMAGE_SIZE;
export const contentType = SHARE_IMAGE_CONTENT_TYPE;

/**
 * The apps list is the CMS page "apps", served by [slug]. It needs its own
 * image file because /apps/<anything> otherwise resolves to a product page.
 */
export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return renderPageShareImage(locale, 'apps');
}
