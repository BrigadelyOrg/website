import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_comparisons_sections_product" AS ENUM('payroll', 'statutory-compliance', 'contractor-payments', 'expense-management', 'vendor-payments', 'asset-management');
  CREATE TABLE "comparisons_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" varchar NOT NULL,
  	"product" "enum_comparisons_sections_product",
  	"heading" varchar NOT NULL,
  	"body" varchar
  );
  
  ALTER TABLE "comparisons" ADD COLUMN "logo_id" integer;
  ALTER TABLE "comparisons" ADD COLUMN "summary" varchar;
  ALTER TABLE "comparisons_sections" ADD CONSTRAINT "comparisons_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."comparisons"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "comparisons_sections_order_idx" ON "comparisons_sections" USING btree ("_order");
  CREATE INDEX "comparisons_sections_parent_id_idx" ON "comparisons_sections" USING btree ("_parent_id");
  ALTER TABLE "comparisons" ADD CONSTRAINT "comparisons_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "comparisons_logo_idx" ON "comparisons" USING btree ("logo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "comparisons_sections" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "comparisons_sections" CASCADE;
  ALTER TABLE "comparisons" DROP CONSTRAINT "comparisons_logo_id_media_id_fk";
  
  DROP INDEX "comparisons_logo_idx";
  ALTER TABLE "comparisons" DROP COLUMN "logo_id";
  ALTER TABLE "comparisons" DROP COLUMN "summary";
  DROP TYPE "public"."enum_comparisons_sections_product";`)
}
