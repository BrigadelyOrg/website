import type { MetadataRoute } from "next";

import { getSitemapEntries } from "@/lib/blog/queries";
import { getGlossarySitemapEntries } from "@/lib/glossary/queries";
import { getPageSitemapEntries } from "@/lib/pages/queries";
import { FEATURE_SLUGS } from "@/content/navigation";
import { SITE_URL } from "@/lib/site";
import { TOOLS, toolIndexable } from "@/lib/tools";

// Generated per request (from cached data) so new articles and glossary terms
// appear without a rebuild. Posts and glossary terms have no Payload drafts
// (`versions.drafts` is off); both queries filter on their own `status` field,
// so only published entries are listed.
export const dynamic = "force-dynamic";

// Fixed dates for hand-written pages: a lastmod that changes on every request
// tells search engines nothing.
// Update a date whenever that page's content changes (and only then).
const HOME_UPDATED = "2026-12-07T00:00:00.000Z"; // new title and headline
const LEGAL_UPDATED = "2026-11-16T00:00:00.000Z";
// The six product feature pages (copy in content/featurePages.ts): new heroes and payroll headline.
const FEATURES_UPDATED = "2026-12-07T00:00:00.000Z";
// /pricing (content/pricing.ts): new plans and layout.
const PRICING_UPDATED = "2026-11-27T00:00:00.000Z";
// /book-a-demo (the demo request form).
const DEMO_UPDATED = "2026-12-06T00:00:00.000Z";
// /switch (content/switch.ts); the competitor pages have their own dates.
const SWITCH_UPDATED = "2026-12-06T00:00:00.000Z";
/** For /blog and /glossary when nothing is published (or the CMS is unreachable). */
const LISTING_FALLBACK = "2026-11-16T00:00:00.000Z";

/** If the database is unreachable, still serve the marketing pages rather than an error. */
async function orEmpty<T>(label: string, load: () => Promise<T[]>): Promise<T[]> {
  try {
    return await load();
  } catch (error) {
    console.error(`sitemap: could not load ${label}`, error);
    return [];
  }
}

/**
 * A listing page changes when its newest entry does: the latest `updatedAt`
 * among the published entries (the same as querying them by -updatedAt, limit 1).
 */
function newestUpdate(entries: readonly { updatedAt: string }[]): string {
  return entries.reduce(
    (newest, entry) => (entry.updatedAt > newest ? entry.updatedAt : newest),
    LISTING_FALLBACK,
  );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, terms, cmsPages] = await Promise.all([
    orEmpty("blog posts", getSitemapEntries),
    orEmpty("glossary terms", getGlossarySitemapEntries),
    orEmpty("solution and comparison pages", getPageSitemapEntries),
  ]);

  // Google reads `lastModified` (when it stays accurate) and ignores
  // `changeFrequency` and `priority`; other crawlers may use them.
  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: HOME_UPDATED, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/pricing`, lastModified: PRICING_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/book-a-demo`, lastModified: DEMO_UPDATED, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/switch`, lastModified: SWITCH_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    ...FEATURE_SLUGS.map((slug) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified: FEATURES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/blog`, lastModified: newestUpdate(posts), changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/glossary`, lastModified: newestUpdate(terms), changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/privacy`, lastModified: LEGAL_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: LEGAL_UPDATED, changeFrequency: "yearly", priority: 0.3 },
  ];

  return [
    ...pages,
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // The tools hub and its calculators, unless they are switched off (lib/tools.ts).
    ...(TOOLS.every(toolIndexable)
      ? [{ url: `${SITE_URL}/tools`, lastModified: TOOLS[0].checkedOn, changeFrequency: "monthly" as const, priority: 0.7 }]
      : []),
    ...TOOLS.filter(toolIndexable).map((tool) => ({
      url: `${SITE_URL}/tools/${tool.slug}`,
      lastModified: tool.checkedOn,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // Published solution and comparison pages (drafts never appear).
    ...cmsPages.map((page) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified: page.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...terms.map((term) => ({
      url: `${SITE_URL}/glossary/${term.slug}`,
      lastModified: term.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
