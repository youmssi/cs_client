import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import { en } from '@payloadcms/translations/languages/en';
import { fr } from '@payloadcms/translations/languages/fr';
import { buildConfig } from 'payload';
import { Apps } from './cms/collections/apps';
import { Faqs } from './cms/collections/faqs';
import { Logos } from './cms/collections/logos';
import { Media } from './cms/collections/media';
import { Pages } from './cms/collections/pages';
import { ProductPages } from './cms/collections/product-pages';
import { Users } from './cms/collections/users';
import { Site } from './cms/globals/site';

const dirname = path.dirname(fileURLToPath(import.meta.url));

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
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL },
    // Blocks are read whole with their page: one JSON column instead of a table per block.
    blocksAsJSON: true,
    // The schema only changes through migrations, in every environment.
    push: false,
    migrationDir: path.resolve(dirname, 'cms/migrations'),
  }),
  plugins: [
    vercelBlobStorage({
      // Without a token (local development) files are stored on disk instead.
      token: process.env.BLOB_READ_WRITE_TOKEN,
      collections: { media: true },
      // Same database schema with and without Blob.
      alwaysInsertFields: true,
      // The browser uploads to Blob directly: Vercel limits request bodies to 4.5 MB.
      clientUploads: true,
    }),
  ],
});
