import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_site_footer_social_links_platform" ADD VALUE 'facebook' BEFORE 'x';
  ALTER TABLE "product_pages" DROP COLUMN "pricing_currency";
  DROP TYPE "public"."enum_product_pages_pricing_currency";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_product_pages_pricing_currency" AS ENUM('USD', 'EUR', 'XAF', 'XOF', 'GNF');
  ALTER TABLE "site_footer_social_links" ALTER COLUMN "platform" SET DATA TYPE text;
  DROP TYPE "public"."enum_site_footer_social_links_platform";
  CREATE TYPE "public"."enum_site_footer_social_links_platform" AS ENUM('linkedin', 'x', 'github', 'discord');
  ALTER TABLE "site_footer_social_links" ALTER COLUMN "platform" SET DATA TYPE "public"."enum_site_footer_social_links_platform" USING "platform"::"public"."enum_site_footer_social_links_platform";
  ALTER TABLE "product_pages" ADD COLUMN "pricing_currency" "enum_product_pages_pricing_currency" DEFAULT 'USD';`)
}
