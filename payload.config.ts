import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getCloudflareContext, type CloudflareContext } from '@opennextjs/cloudflare';
import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite';
import { r2Storage } from '@payloadcms/storage-r2';
import { en } from '@payloadcms/translations/languages/en';
import { fr } from '@payloadcms/translations/languages/fr';
import { buildConfig, type PayloadLogger } from 'payload';
import type { GetPlatformProxyOptions } from 'wrangler';
import { Apps } from './cms/collections/apps';
import { Faqs } from './cms/collections/faqs';
import { Logos } from './cms/collections/logos';
import { Media } from './cms/collections/media';
import { Pages } from './cms/collections/pages';
import { ProductPages } from './cms/collections/product-pages';
import { Users } from './cms/collections/users';
import { Site } from './cms/globals/site';

const dirname = path.dirname(fileURLToPath(import.meta.url));

const isProduction = process.env.NODE_ENV === 'production';

function realpath(value: string): string | undefined {
  try {
    return fs.existsSync(value) ? fs.realpathSync(value) : undefined;
  } catch {
    return undefined;
  }
}

/** True when run by the Payload CLI (migrations, type generation) or `next build`. */
const isCLI = process.argv.some((value) => {
  const resolved = realpath(value);
  return Boolean(
    resolved &&
      (resolved.endsWith(path.join('payload', 'bin.js')) ||
        resolved.endsWith(path.join('next', 'dist', 'bin', 'next'))),
  );
});

/**
 * Locally and in the CLI the D1 and R2 bindings come from wrangler's local
 * emulation; inside the deployed Worker they come from the request context.
 */
async function getCloudflareContextFromWrangler(): Promise<CloudflareContext> {
  // The module name is built at runtime so the bundler does not pull wrangler into the Worker.
  const { getPlatformProxy } = await import(/* webpackIgnore: true */ `${'__wrangler'.replaceAll('_', '')}`);
  return getPlatformProxy({
    environment: process.env.CLOUDFLARE_ENV,
    remoteBindings: isProduction,
  } satisfies GetPlatformProxyOptions);
}

const cloudflare =
  isCLI || !isProduction ? await getCloudflareContextFromWrangler() : await getCloudflareContext({ async: true });

/** Workers have no `fs.write`, which pino needs: log JSON lines to the console instead. */
function createLog(level: string, write: typeof console.log) {
  return (objOrMsg: object | string, msg?: string) => {
    const entry = typeof objOrMsg === 'string' ? { msg: objOrMsg } : { ...objOrMsg, ...(msg ? { msg } : {}) };
    write(JSON.stringify({ level, ...entry }));
  };
}

const workerLogger = {
  level: process.env.PAYLOAD_LOG_LEVEL || 'info',
  trace: createLog('trace', console.debug),
  debug: createLog('debug', console.debug),
  info: createLog('info', console.log),
  warn: createLog('warn', console.warn),
  error: createLog('error', console.error),
  fatal: createLog('fatal', console.error),
  silent: () => {},
} as unknown as PayloadLogger;

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: { titleSuffix: ' — MRVIN100' },
  },
  i18n: {
    supportedLanguages: { fr, en },
    fallbackLanguage: 'fr',
  },
  localization: {
    locales: [
      { code: 'fr', label: 'Français' },
      { code: 'en', label: 'English' },
    ],
    defaultLocale: 'fr',
    fallback: true,
  },
  collections: [Pages, ProductPages, Apps, Faqs, Logos, Media, Users],
  globals: [Site],
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, 'cms/payload-types.ts') },
  db: sqliteD1Adapter({
    binding: cloudflare.env.D1,
    // Blocks are read whole with their page: one JSON column instead of a table per block.
    blocksAsJSON: true,
    migrationDir: path.resolve(dirname, 'cms/migrations'),
  }),
  logger: isProduction ? workerLogger : undefined,
  plugins: [
    r2Storage({
      bucket: cloudflare.env.R2,
      collections: { media: true },
    }),
  ],
});
