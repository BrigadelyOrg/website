import { introCtaFor } from "@/content/blogCtas";
import type { FeatureSlug } from "@/content/navigation";

import { getPublishedPosts } from "./queries";
import type { BlogPostCard } from "./types";

/**
 * Published articles about a product (by category, then title, with the same
 * rules as the article CTAs in content/blogCtas.ts), newest first.
 *
 * The product pages are prerendered and `next build` must never need the
 * database, so during the build this returns nothing; the pages regenerate
 * every 10 minutes and when an article is saved, which fills the list in.
 */
export async function guidesForProduct(slug: FeatureSlug, limit = 3): Promise<BlogPostCard[]> {
  if (process.env.NEXT_PHASE === "phase-production-build") return [];
  try {
    const posts = await getPublishedPosts();
    return posts
      .filter((post) => {
        const cta = introCtaFor(post.category?.title, post.title, post.pillar);
        return cta.stage === "consideration" && cta.product === slug;
      })
      .slice(0, limit);
  } catch (error) {
    console.error("guides: could not load articles", error);
    return [];
  }
}
