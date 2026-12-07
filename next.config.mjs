import path from "node:path";
import { fileURLToPath } from "node:url";

import { withPayload } from "@payloadcms/next/withPayload";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the project root: a stray package-lock.json in a parent folder
  // (e.g. the home directory) would otherwise make Next guess the root.
  turbopack: {
    root: projectRoot,
  },
  images: {
    // 75 is the default; photos of people use 90 (components/pages/Photo.tsx).
    qualities: [75, 90],
  },
  // The GA4 Data API client loads Google's API definitions from its own files at
  // runtime, so require it (and the auth library it shares) from node_modules
  // instead of bundling them.
  serverExternalPackages: ["@google-analytics/data", "@googleapis/searchconsole", "google-auth-library"],
  async redirects() {
    return [
      // /resources was retired on 2026-11-14. Old links and search results land
      // on the blog instead of a 404.
      { source: "/resources", destination: "/blog", permanent: true },
      // The glossary term was renamed in the CMS (FIRS became NRS) on 2026-12. Google
      // still ranks the old URL, so it must keep working.
      { source: "/glossary/firs-vs-sirs", destination: "/glossary/nrs-vs-sirs", permanent: true },
      // Comparison pages became "Switch to Brigadely" on 2026-12-06.
      { source: "/compare", destination: "/switch", permanent: true },
      { source: "/compare/:slug", destination: "/switch/:slug", permanent: true },
      // TODO(selim): old pricing or plan page URLs, if any existed before /pricing,
      // e.g. { source: "/plans", destination: "/pricing", permanent: true }.
      // Redirects for CMS content (articles, glossary terms) live in /admin → Redirects
      // and are added automatically when a published slug changes.
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options",  value: "nosniff" },
          { key: "X-Frame-Options",          value: "SAMEORIGIN" },
          { key: "X-XSS-Protection",         value: "1; mode=block" },
          { key: "Referrer-Policy",           value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy",        value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // Netlify keeps a copy for 10 minutes, and serves it while it makes the next one,
        // so Google never waits for a cold server or database. A deploy clears it.
        source: "/sitemap.xml",
        headers: [{ key: "Netlify-CDN-Cache-Control", value: "public, durable, max-age=600, stale-while-revalidate=86400" }],
      },
    ];
  },
};

// withPayload wires Payload's admin (/admin) and REST API (/api) into Next.js.
export default withPayload(nextConfig, { devBundleServerPackages: false });
