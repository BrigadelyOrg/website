/**
 * Creates blog articles from the Markdown drafts in scripts/blog-drafts/posts
 * (see scripts/blog-drafts/drafts.ts for the file format):
 *
 *   npm run seed:blog-drafts                        create every draft not in the CMS yet
 *   npm run seed:blog-drafts -- check               check the drafts; change nothing
 *   npm run seed:blog-drafts -- covers <folder>     save the cover images there; change nothing
 *   npm run seed:blog-drafts -- only <slug>,<slug>  limit any of the above to these drafts
 *
 * The options are plain words, not --flags: `payload run` drops --flags before the script sees them.
 *
 * Every article is created as a DRAFT with its cover image (drawn by
 * scripts/blog-drafts/cover.ts and uploaded to the media library). An article
 * whose slug already exists is skipped and never changed, so running it twice
 * is safe. Missing categories are created. The author is the account in
 * SEED_AUTHOR_EMAIL, or else the first admin.
 *
 * It writes to the database in DATABASE_URI and uploads to the media storage
 * in S3_* (from .env). Nothing is published: read each draft in /admin → Blog
 * and glossary → Blog posts, check its review notes (printed below), then publish it.
 */
import fs from "node:fs";
import path from "node:path";

import { convertMarkdownToLexical, editorConfigFactory } from "@payloadcms/richtext-lexical";
import { getPayload } from "payload";

import { editor } from "../cms/editor";
import { slugify } from "../lib/slugify";
import config from "../payload.config";
import type { Post } from "../payload-types";
import { renderCover } from "./blog-drafts/cover";
import { loadDrafts } from "./blog-drafts/drafts";

const args = process.argv.slice(2);
/** The word after `name` ("only a,b" → "a,b"), or undefined. */
const option = (name: string) => {
  const index = args.indexOf(name);
  return index === -1 ? undefined : (args[index + 1] ?? "");
};
const only = option("only")?.split(",").map((slug) => slug.trim()).filter(Boolean);

const { drafts, problems } = loadDrafts(only);
if (drafts.length === 0) {
  console.log("No drafts found in scripts/blog-drafts/posts.");
  process.exit(0);
}
const failing = Object.entries(problems);
for (const [file, list] of failing) console.log(`\n${file}\n${list.map((p) => `  - ${p}`).join("\n")}`);
console.log(`\n${drafts.length} drafts, ${failing.length} with problems.`);
if (args.includes("check") || failing.length > 0) process.exit(failing.length > 0 ? 1 : 0);

const coversFolder = option("covers");
if (coversFolder) {
  fs.mkdirSync(coversFolder, { recursive: true });
  for (const draft of drafts) fs.writeFileSync(path.join(coversFolder, `${draft.slug}.jpg`), await renderCover(draft));
  console.log(`Saved ${drafts.length} covers in ${coversFolder}.`);
  process.exit(0);
}

const payload = await getPayload({ config });
const editorConfig = await editorConfigFactory.fromEditor({ config: payload.config, editor });

const authorEmail = process.env.SEED_AUTHOR_EMAIL;
const { docs: authors } = await payload.find({
  collection: "users",
  where: authorEmail ? { email: { equals: authorEmail } } : { role: { equals: "admin" } },
  sort: "createdAt",
  limit: 1,
  depth: 0,
});
if (!authors[0]) throw new Error(authorEmail ? `No account with the email in SEED_AUTHOR_EMAIL.` : "No admin account to use as the author.");

const categoryIds = new Map<string, number>();
async function categoryId(title: string): Promise<number> {
  const known = categoryIds.get(title);
  if (known) return known;
  // By slug first: an existing category's title may differ slightly (a stray space, different case),
  // but its slug is unique, and creating a second one with the same slug fails.
  const slug = slugify(title);
  const { docs } = await payload.find({
    collection: "categories",
    where: { or: [{ slug: { equals: slug } }, { title: { equals: title } }] },
    limit: 1,
    depth: 0,
  });
  const id = docs[0]?.id ?? (await payload.create({ collection: "categories", data: { title, slug } })).id;
  categoryIds.set(title, id);
  return id;
}

/** "PiggyBank" → "piggy bank". */
const iconWords = (name: string) => name.replace(/([a-z])([A-Z0-9])/g, "$1 $2").toLowerCase();

const created: string[] = [];
const skipped: string[] = [];
for (const draft of drafts) {
  const { totalDocs } = await payload.count({ collection: "posts", where: { slug: { equals: draft.slug } } });
  if (totalDocs > 0) {
    skipped.push(draft.slug);
    continue;
  }
  // Category first, so a failure here never leaves an uploaded cover behind.
  const category = await categoryId(draft.category);
  // Reuse the cover if an earlier run uploaded it but stopped before creating the article.
  const filename = `${draft.slug}-cover.jpg`;
  const { docs: covers } = await payload.find({ collection: "media", where: { filename: { equals: filename } }, limit: 1, depth: 0 });
  let cover = covers[0];
  if (!cover) {
    const image = await renderCover(draft);
    cover = await payload.create({
      collection: "media",
      data: { alt: `Green Brigadely cover with a ${iconWords(draft.icon)} icon` },
      file: { data: image, mimetype: "image/jpeg", name: filename, size: image.length },
    });
  }
  await payload.create({
    collection: "posts",
    data: {
      title: draft.title,
      slug: draft.slug,
      status: "draft",
      excerpt: draft.excerpt,
      coverImage: cover.id,
      content: convertMarkdownToLexical({ editorConfig, markdown: draft.body }) as Post["content"],
      faqs: draft.faqs ?? [],
      readTime: Math.max(1, Math.round(draft.words / 200)),
      // Today at 12:00 UTC, as the CMS's own default; editors set the real date when they publish.
      publishedDate: new Date(new Date().setUTCHours(12, 0, 0, 0)).toISOString(),
      pillar: draft.pillar as Post["pillar"],
      buyerIntent: draft.buyerIntent ?? false,
      category,
      author: authors[0].id,
      meta: { title: draft.metaTitle, description: draft.metaDescription, keywords: draft.keywords, image: cover.id },
    },
  });
  created.push(draft.slug);
  console.log(`Created draft: ${draft.title}`);
  for (const note of draft.reviewNotes ?? []) console.log(`  Review: ${note}`);
}

console.log(`\nDrafts created: ${created.length}. Already in the CMS, left alone: ${skipped.length}${skipped.length ? ` (${skipped.join(", ")})` : ""}.`);
console.log("Nothing was published. Read and publish them in /admin → Blog and glossary → Blog posts.");
process.exit(0);
