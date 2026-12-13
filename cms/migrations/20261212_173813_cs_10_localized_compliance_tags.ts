import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "product_pages_texts" ADD COLUMN "locale" "_locales";
  CREATE INDEX "product_pages_texts_locale_parent" ON "product_pages_texts" USING btree ("locale","parent_id");`)

  // The tags written so far are the English ones; French starts as a copy
  // until the content script translates it.
  await db.execute(sql`
   UPDATE "product_pages_texts" SET "locale" = 'en' WHERE "locale" IS NULL AND "path" = 'compliance_tags';
  INSERT INTO "product_pages_texts" ("order", "parent_id", "path", "text", "locale")
    SELECT "order", "parent_id", "path", "text", 'fr' FROM "product_pages_texts" WHERE "locale" = 'en' AND "path" = 'compliance_tags';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DELETE FROM "product_pages_texts" WHERE "locale" IS DISTINCT FROM 'en' AND "path" = 'compliance_tags';
  DROP INDEX "product_pages_texts_locale_parent";
  ALTER TABLE "product_pages_texts" DROP COLUMN "locale";`)
}
