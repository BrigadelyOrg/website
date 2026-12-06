import type { CollectionAfterChangeHook } from "payload";

type Routed = { id: number | string; slug?: string | null; status?: string | null };

/**
 * When a published article or glossary term gets a new slug, its old URL
 * redirects to the new one, so links and search rankings keep working.
 *
 * - Older redirects that pointed at the old URL now point at the new one (no
 *   chains of redirects).
 * - A redirect away from the entry's current URL is removed (a slug can be
 *   changed back).
 * - Drafts never had a public URL, so they get no redirect.
 */
export function redirectOnSlugChange(section: "blog" | "glossary" | "solutions" | "compare"): CollectionAfterChangeHook<Routed> {
  return async ({ doc, previousDoc, operation, req }) => {
    if (doc.status !== "published" || !doc.slug) return doc;
    const to = `/${section}/${doc.slug}`;
    const { payload } = req;

    // This address is live, so nothing should redirect away from it.
    await payload.delete({ collection: "redirects", where: { from: { equals: to } }, req });

    const oldSlug = operation === "update" && previousDoc?.status === "published" ? previousDoc.slug : null;
    if (!oldSlug || oldSlug === doc.slug) return doc;
    const from = `/${section}/${oldSlug}`;

    await payload.update({ collection: "redirects", where: { to: { equals: from } }, data: { to }, req });
    const existing = await payload.find({ collection: "redirects", where: { from: { equals: from } }, limit: 1, depth: 0, req });
    if (existing.docs[0]) {
      await payload.update({ collection: "redirects", id: existing.docs[0].id, data: { to }, req });
    } else {
      await payload.create({ collection: "redirects", data: { from, to }, req });
    }
    return doc;
  };
}
