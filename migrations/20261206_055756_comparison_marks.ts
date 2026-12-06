import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_comparisons_rows_brigadely_mark" AS ENUM('yes', 'partly', 'no');
  CREATE TYPE "public"."enum_comparisons_rows_other_mark" AS ENUM('yes', 'partly', 'no');
  ALTER TABLE "comparisons_rows" ADD COLUMN "category" varchar;
  ALTER TABLE "comparisons_rows" ADD COLUMN "brigadely_mark" "enum_comparisons_rows_brigadely_mark";
  ALTER TABLE "comparisons_rows" ADD COLUMN "other_mark" "enum_comparisons_rows_other_mark";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "comparisons_rows" DROP COLUMN "category";
  ALTER TABLE "comparisons_rows" DROP COLUMN "brigadely_mark";
  ALTER TABLE "comparisons_rows" DROP COLUMN "other_mark";
  DROP TYPE "public"."enum_comparisons_rows_brigadely_mark";
  DROP TYPE "public"."enum_comparisons_rows_other_mark";`)
}
