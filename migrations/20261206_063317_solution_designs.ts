import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_solutions_layout" AS ENUM('industry', 'team', 'partner');
  CREATE TABLE "solutions_menu_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL
  );
  
  CREATE TABLE "solutions_menu" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "solutions_menu_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"solutions_id" integer
  );
  
  ALTER TABLE "solutions_helps" ADD COLUMN "label" varchar;
  ALTER TABLE "solutions_helps" ADD COLUMN "image_id" integer;
  ALTER TABLE "solutions" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "solutions" ADD COLUMN "layout" "enum_solutions_layout" DEFAULT 'industry' NOT NULL;
  ALTER TABLE "solutions" ADD COLUMN "menu_label" varchar;
  ALTER TABLE "solutions" ADD COLUMN "menu_subtitle" varchar;
  ALTER TABLE "solutions_menu_groups" ADD CONSTRAINT "solutions_menu_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_menu_rels" ADD CONSTRAINT "solutions_menu_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."solutions_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_menu_rels" ADD CONSTRAINT "solutions_menu_rels_solutions_fk" FOREIGN KEY ("solutions_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "solutions_menu_groups_order_idx" ON "solutions_menu_groups" USING btree ("_order");
  CREATE INDEX "solutions_menu_groups_parent_id_idx" ON "solutions_menu_groups" USING btree ("_parent_id");
  CREATE INDEX "solutions_menu_rels_order_idx" ON "solutions_menu_rels" USING btree ("order");
  CREATE INDEX "solutions_menu_rels_parent_idx" ON "solutions_menu_rels" USING btree ("parent_id");
  CREATE INDEX "solutions_menu_rels_path_idx" ON "solutions_menu_rels" USING btree ("path");
  CREATE INDEX "solutions_menu_rels_solutions_id_idx" ON "solutions_menu_rels" USING btree ("solutions_id");
  ALTER TABLE "solutions_helps" ADD CONSTRAINT "solutions_helps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "solutions" ADD CONSTRAINT "solutions_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "solutions_helps_image_idx" ON "solutions_helps" USING btree ("image_id");
  CREATE INDEX "solutions_hero_hero_image_idx" ON "solutions" USING btree ("hero_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "solutions_menu_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "solutions_menu" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "solutions_menu_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "solutions_menu_groups" CASCADE;
  DROP TABLE "solutions_menu" CASCADE;
  DROP TABLE "solutions_menu_rels" CASCADE;
  ALTER TABLE "solutions_helps" DROP CONSTRAINT "solutions_helps_image_id_media_id_fk";
  
  ALTER TABLE "solutions" DROP CONSTRAINT "solutions_hero_image_id_media_id_fk";
  
  DROP INDEX "solutions_helps_image_idx";
  DROP INDEX "solutions_hero_hero_image_idx";
  ALTER TABLE "solutions_helps" DROP COLUMN "label";
  ALTER TABLE "solutions_helps" DROP COLUMN "image_id";
  ALTER TABLE "solutions" DROP COLUMN "hero_image_id";
  ALTER TABLE "solutions" DROP COLUMN "layout";
  ALTER TABLE "solutions" DROP COLUMN "menu_label";
  ALTER TABLE "solutions" DROP COLUMN "menu_subtitle";
  DROP TYPE "public"."enum_solutions_layout";`)
}
