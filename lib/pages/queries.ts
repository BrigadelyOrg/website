import config from "@payload-config";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";

import type { Comparison, Solution } from "@/payload-types";

import { BLOG_CACHE_TAG, BLOG_CACHE_TTL_SECONDS } from "../blog/cache";

// Solution and comparison pages share the blog's cache tag: Payload hooks on
// every CMS save expire it (cms/hooks/revalidateBlog.ts).
const CACHE_OPTIONS = { tags: [BLOG_CACHE_TAG], revalidate: BLOG_CACHE_TTL_SECONDS };

type PageCollection = "solutions" | "comparisons";

async function findBySlug<T>(collection: PageCollection, slug: string, includeDrafts: boolean): Promise<T | null> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection,
    where: includeDrafts ? { slug: { equals: slug } } : { and: [{ slug: { equals: slug } }, { status: { equals: "published" } }] },
    limit: 1,
    depth: 2,
  });
  return (docs[0] as T | undefined) ?? null;
}

const publishedSolution = unstable_cache((slug: string) => findBySlug<Solution>("solutions", slug, false), ["pages", "solution"], CACHE_OPTIONS);
const publishedComparison = unstable_cache((slug: string) => findBySlug<Comparison>("comparisons", slug, false), ["pages", "comparison"], CACHE_OPTIONS);

/** A published solution page, or (in preview, for signed-in CMS users) a draft too, uncached. */
export function getSolution(slug: string, preview: boolean): Promise<Solution | null> {
  return preview ? findBySlug<Solution>("solutions", slug, true) : publishedSolution(slug);
}

export function getComparison(slug: string, preview: boolean): Promise<Comparison | null> {
  return preview ? findBySlug<Comparison>("comparisons", slug, true) : publishedComparison(slug);
}

/** Published solution and comparison pages for the sitemap. */
export const getPageSitemapEntries = unstable_cache(
  async (): Promise<{ path: string; updatedAt: string }[]> => {
    const payload = await getPayload({ config });
    const select = { slug: true, updatedAt: true } as const;
    const where = { status: { equals: "published" } } as const;
    const [solutions, comparisons] = await Promise.all([
      payload.find({ collection: "solutions", where, select, limit: 200, depth: 0, pagination: false }),
      payload.find({ collection: "comparisons", where, select, limit: 200, depth: 0, pagination: false }),
    ]);
    return [
      ...solutions.docs.map((d) => ({ path: `/solutions/${d.slug}`, updatedAt: d.updatedAt })),
      ...comparisons.docs.map((d) => ({ path: `/compare/${d.slug}`, updatedAt: d.updatedAt })),
    ];
  },
  ["pages", "sitemap-entries"],
  CACHE_OPTIONS,
);
