import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_posts_pillar" AS ENUM('financial-operations', 'payroll', 'statutory', 'payables', 'expenses', 'contractors-cross-border', 'assets', 'multi-organisation', 'receivables-education');
  CREATE TYPE "public"."enum_glossary_related_product" AS ENUM('payroll', 'statutory-compliance', 'contractor-payments', 'expense-management', 'vendor-payments', 'asset-management');
  ALTER TABLE "posts" ADD COLUMN "pillar" "enum_posts_pillar";
  ALTER TABLE "glossary" ADD COLUMN "why_it_matters" varchar;
  ALTER TABLE "glossary" ADD COLUMN "example" varchar;
  ALTER TABLE "glossary" ADD COLUMN "common_mistake" varchar;
  ALTER TABLE "glossary" ADD COLUMN "related_product" "enum_glossary_related_product";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" DROP COLUMN "pillar";
  ALTER TABLE "glossary" DROP COLUMN "why_it_matters";
  ALTER TABLE "glossary" DROP COLUMN "example";
  ALTER TABLE "glossary" DROP COLUMN "common_mistake";
  ALTER TABLE "glossary" DROP COLUMN "related_product";
  DROP TYPE "public"."enum_posts_pillar";
  DROP TYPE "public"."enum_glossary_related_product";`)
}
