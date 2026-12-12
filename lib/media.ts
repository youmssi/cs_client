const PLACEHOLDER_IMAGE = '/placeholder.svg';

type MediaLike = string | { url?: string | null } | null | undefined;

/** URL of an image from the CMS: Vercel Blob in production, `/api/media/file/…` locally. */
export function getMediaUrl(media: MediaLike): string {
  const url = typeof media === 'string' ? media : media?.url;
  return url || PLACEHOLDER_IMAGE;
}
