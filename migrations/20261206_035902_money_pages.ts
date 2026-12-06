import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_solutions_helps_product" AS ENUM('payroll', 'statutory-compliance', 'contractor-payments', 'expense-management', 'vendor-payments', 'asset-management');
  CREATE TYPE "public"."enum_solutions_cta_stage" AS ENUM('consideration', 'decision');
  CREATE TYPE "public"."enum_solutions_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_comparisons_status" AS ENUM('draft', 'published');
  CREATE TABLE "solutions_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar NOT NULL
  );
  
  CREATE TABLE "solutions_helps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar NOT NULL,
  	"product" "enum_solutions_helps_product"
  );
  
  CREATE TABLE "solutions_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "solutions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar NOT NULL,
  	"hero_emphasis" varchar,
  	"hero_body" varchar NOT NULL,
  	"proof_id" integer,
  	"cta_stage" "enum_solutions_cta_stage" DEFAULT 'decision',
  	"cta_heading" varchar,
  	"cta_body" varchar,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"status" "enum_solutions_status" DEFAULT 'draft' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "comparisons_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"criterion" varchar NOT NULL,
  	"brigadely" varchar NOT NULL,
  	"other" varchar NOT NULL
  );
  
  CREATE TABLE "comparisons_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "comparisons" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"competitor" varchar NOT NULL,
  	"intro" varchar NOT NULL,
  	"best_for_brigadely" varchar,
  	"best_for_other" varchar,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"checked_on" timestamp(3) with time zone,
  	"status" "enum_comparisons_status" DEFAULT 'draft' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "solutions_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "comparisons_id" integer;
  ALTER TABLE "solutions_problems" ADD CONSTRAINT "solutions_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_helps" ADD CONSTRAINT "solutions_helps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_faqs" ADD CONSTRAINT "solutions_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions" ADD CONSTRAINT "solutions_proof_id_case_studies_id_fk" FOREIGN KEY ("proof_id") REFERENCES "public"."case_studies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "solutions" ADD CONSTRAINT "solutions_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "comparisons_rows" ADD CONSTRAINT "comparisons_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."comparisons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "comparisons_faqs" ADD CONSTRAINT "comparisons_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."comparisons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "comparisons" ADD CONSTRAINT "comparisons_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "solutions_problems_order_idx" ON "solutions_problems" USING btree ("_order");
  CREATE INDEX "solutions_problems_parent_id_idx" ON "solutions_problems" USING btree ("_parent_id");
  CREATE INDEX "solutions_helps_order_idx" ON "solutions_helps" USING btree ("_order");
  CREATE INDEX "solutions_helps_parent_id_idx" ON "solutions_helps" USING btree ("_parent_id");
  CREATE INDEX "solutions_faqs_order_idx" ON "solutions_faqs" USING btree ("_order");
  CREATE INDEX "solutions_faqs_parent_id_idx" ON "solutions_faqs" USING btree ("_parent_id");
  CREATE INDEX "solutions_proof_idx" ON "solutions" USING btree ("proof_id");
  CREATE INDEX "solutions_meta_meta_image_idx" ON "solutions" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "solutions_slug_idx" ON "solutions" USING btree ("slug");
  CREATE INDEX "solutions_status_idx" ON "solutions" USING btree ("status");
  CREATE INDEX "solutions_updated_at_idx" ON "solutions" USING btree ("updated_at");
  CREATE INDEX "solutions_created_at_idx" ON "solutions" USING btree ("created_at");
  CREATE INDEX "comparisons_rows_order_idx" ON "comparisons_rows" USING btree ("_order");
  CREATE INDEX "comparisons_rows_parent_id_idx" ON "comparisons_rows" USING btree ("_parent_id");
  CREATE INDEX "comparisons_faqs_order_idx" ON "comparisons_faqs" USING btree ("_order");
  CREATE INDEX "comparisons_faqs_parent_id_idx" ON "comparisons_faqs" USING btree ("_parent_id");
  CREATE INDEX "comparisons_meta_meta_image_idx" ON "comparisons" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "comparisons_slug_idx" ON "comparisons" USING btree ("slug");
  CREATE INDEX "comparisons_status_idx" ON "comparisons" USING btree ("status");
  CREATE INDEX "comparisons_updated_at_idx" ON "comparisons" USING btree ("updated_at");
  CREATE INDEX "comparisons_created_at_idx" ON "comparisons" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_solutions_fk" FOREIGN KEY ("solutions_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_comparisons_fk" FOREIGN KEY ("comparisons_id") REFERENCES "public"."comparisons"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_solutions_id_idx" ON "payload_locked_documents_rels" USING btree ("solutions_id");
  CREATE INDEX "payload_locked_documents_rels_comparisons_id_idx" ON "payload_locked_documents_rels" USING btree ("comparisons_id");`)
}

// Generated by Payload; the constraints are dropped before the tables (the generated order fails).
export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_solutions_fk";
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_comparisons_fk";
  ALTER TABLE "solutions_problems" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "solutions_helps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "solutions_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "solutions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "comparisons_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "comparisons_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "comparisons" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "solutions_problems" CASCADE;
  DROP TABLE "solutions_helps" CASCADE;
  DROP TABLE "solutions_faqs" CASCADE;
  DROP TABLE "solutions" CASCADE;
  DROP TABLE "comparisons_rows" CASCADE;
  DROP TABLE "comparisons_faqs" CASCADE;
  DROP TABLE "comparisons" CASCADE;
  DROP INDEX IF EXISTS "payload_locked_documents_rels_solutions_id_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_comparisons_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "solutions_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "comparisons_id";
  DROP TYPE "public"."enum_solutions_helps_product";
  DROP TYPE "public"."enum_solutions_cta_stage";
  DROP TYPE "public"."enum_solutions_status";
  DROP TYPE "public"."enum_comparisons_status";`)
}
