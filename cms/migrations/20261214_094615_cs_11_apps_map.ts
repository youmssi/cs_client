import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_apps_status" AS ENUM('live', 'pilot', 'in_development', 'coming_soon');
  ALTER TYPE "public"."enum_apps_category" ADD VALUE 'Events' BEFORE 'Other';
  ALTER TYPE "public"."enum_apps_category" ADD VALUE 'Productivity' BEFORE 'Other';
  ALTER TYPE "public"."enum_apps_category" ADD VALUE 'Training' BEFORE 'Other';
  ALTER TYPE "public"."enum_apps_category" ADD VALUE 'OpenSource' BEFORE 'Other';
  ALTER TYPE "public"."enum_apps_category" ADD VALUE 'Community' BEFORE 'Other';
  ALTER TABLE "apps" ADD COLUMN "site_url" varchar;
  ALTER TABLE "apps" ADD COLUMN "status" "enum_apps_status" DEFAULT 'live';
  ALTER TABLE "apps_locales" ADD COLUMN "price_from" varchar;
  ALTER TABLE "apps_locales" ADD COLUMN "licence" varchar;
  ALTER TABLE "apps_locales" ADD COLUMN "features" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "apps" ALTER COLUMN "category" SET DATA TYPE text;
  ALTER TABLE "apps" ALTER COLUMN "category" SET DEFAULT 'Other'::text;
  DROP TYPE "public"."enum_apps_category";
  CREATE TYPE "public"."enum_apps_category" AS ENUM('Healthcare', 'Education', 'Finance', 'Logistics', 'HR', 'ERP', 'Government', 'Retail', 'Manufacturing', 'Other');
  ALTER TABLE "apps" ALTER COLUMN "category" SET DEFAULT 'Other'::"public"."enum_apps_category";
  ALTER TABLE "apps" ALTER COLUMN "category" SET DATA TYPE "public"."enum_apps_category" USING "category"::"public"."enum_apps_category";
  ALTER TABLE "apps" DROP COLUMN "site_url";
  ALTER TABLE "apps" DROP COLUMN "status";
  ALTER TABLE "apps_locales" DROP COLUMN "price_from";
  ALTER TABLE "apps_locales" DROP COLUMN "licence";
  ALTER TABLE "apps_locales" DROP COLUMN "features";
  DROP TYPE "public"."enum_apps_status";`)
}
