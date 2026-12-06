import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

/**
 * /robots.txt. Crawlers may fetch everything a page needs to render, including
 * Next.js scripts and optimised images (/_next/…) and CMS images
 * (/api/media/file/…). Kept out: the CMS admin and the rest of its API.
 *
 * Pages that must stay out of search results use a `noindex` robots meta tag
 * instead (lib/metadata.ts), which only works if crawlers may fetch them.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/api/media/file/"],
      disallow: ["/admin", "/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
