import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };
export const SHARE_IMAGE_CONTENT_TYPE = 'image/png';

const COLORS = {
  surface: '#F4EEE5',
  ink: '#37322F',
  inkMuted: 'rgba(55, 50, 47, 0.72)',
  brand: '#034CAD',
};

const DESCRIPTION_MAX_LENGTH = 150;

/**
 * The image URL only changes when the code does, not when the page's CMS
 * text does, so it is cached for a day instead of next/og's default year.
 */
const CACHE_CONTROL = 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800';

export interface ShareImageInput {
  title: string;
  description?: string | null;
  /** Short label above the title, e.g. the section a product belongs to. */
  eyebrow?: string | null;
  /** Colour of the rule above the footer; the brand blue by default. */
  accent?: string | null;
}

interface ShareImageAssets {
  serif: ArrayBuffer;
  sans: ArrayBuffer;
  wordmark: string;
}

let assetsPromise: Promise<ShareImageAssets> | null = null;

function toArrayBuffer(buffer: Buffer): ArrayBuffer {
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
}

function loadAssets(): Promise<ShareImageAssets> {
  assetsPromise ??= (async () => {
    const dir = join(process.cwd(), 'assets', 'og');
    const [serif, sans, wordmark] = await Promise.all([
      readFile(join(dir, 'instrument-serif-latin-400-normal.woff')),
      readFile(join(dir, 'inter-latin-500-normal.woff')),
      readFile(join(dir, 'mrvin100-wordmark.svg')),
    ]);
    return {
      serif: toArrayBuffer(serif),
      sans: toArrayBuffer(sans),
      wordmark: `data:image/svg+xml;base64,${wordmark.toString('base64')}`,
    };
  })().catch((error: unknown) => {
    assetsPromise = null;
    throw error;
  });
  return assetsPromise;
}

/** Cuts text at a word boundary so it fits the description area. */
export function truncate(text: string, maxLength = DESCRIPTION_MAX_LENGTH): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const cut = clean.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:–—-]+$/, '')}…`;
}

/** Typographic apostrophes read better at display sizes than straight ones. */
function curlApostrophes(text: string): string {
  return text.replace(/(\w)'(\w)/g, '$1\u2019$2');
}

function titleFontSize(title: string): number {
  if (title.length <= 32) return 96;
  if (title.length <= 56) return 80;
  return 64;
}

/** Renders the 1200×630 image shown when a page is shared. */
export async function renderShareImage({
  title,
  description,
  eyebrow,
  accent,
}: ShareImageInput): Promise<ImageResponse> {
  const { serif, sans, wordmark } = await loadAssets();
  const heading = curlApostrophes(title);
  const text = description ? curlApostrophes(truncate(description)) : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 80px 56px',
          backgroundColor: COLORS.surface,
          color: COLORS.ink,
          fontFamily: 'Inter',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img elements */}
        <img src={wordmark} alt="" width={220} height={75} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {eyebrow ? (
            <div
              style={{
                display: 'flex',
                fontSize: 24,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: accent ?? COLORS.brand,
              }}
            >
              {eyebrow}
            </div>
          ) : null}
          <div
            style={{
              display: 'flex',
              fontFamily: 'Instrument Serif',
              fontSize: titleFontSize(heading),
              lineHeight: 1.05,
              letterSpacing: -1,
              maxWidth: 980,
            }}
          >
            {heading}
          </div>
          {text ? (
            <div style={{ display: 'flex', fontSize: 28, lineHeight: 1.4, color: COLORS.inkMuted, maxWidth: 960 }}>
              {text}
            </div>
          ) : null}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', height: 3, width: 120, backgroundColor: accent ?? COLORS.brand }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: COLORS.inkMuted }}>
            <span>mrvin100.de</span>
            <span>Conakry · Berlin</span>
          </div>
        </div>
      </div>
    ),
    {
      ...SHARE_IMAGE_SIZE,
      headers: { 'Cache-Control': CACHE_CONTROL },
      fonts: [
        { name: 'Instrument Serif', data: serif, weight: 400, style: 'normal' },
        { name: 'Inter', data: sans, weight: 500, style: 'normal' },
      ],
    },
  );
}
