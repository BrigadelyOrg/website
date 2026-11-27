/** Public origin, used to build absolute URLs (canonical links, Open Graph, sitemap). */
export const SITE_URL = "https://brigadely.com";

/** Product sign-up, the primary conversion link across the marketing site. */
export const SIGNUP_URL = "https://app.brigadely.com/signup";

/**
 * What Brigadely is, in one line: the structured data's `description` and the
 * start of the meta description. Brigadely is live in Nigeria only, so the
 * copy names Nigeria (searchers add "Nigeria" to payroll and PAYE queries).
 * Positioning: a financial OS, never "payroll software".
 */
export const SITE_SUMMARY =
  "Brigadely is the financial OS for Nigerian businesses. Run payroll, remit PAYE and pension, and pay vendors on one ledger.";

/** The site-wide meta description (root layout and home page); about 150 characters, so Google shows it whole. */
export const SITE_DESCRIPTION = `${SITE_SUMMARY} Start a 30-day free trial.`;

/** The site-wide default title (root layout, and the home page's share title). */
export const SITE_TITLE = "Brigadely: the financial OS for Nigerian businesses";

/** Stable ids that let the JSON-LD blocks on a page refer to each other. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Where Brigadely is based (the footer's "Ibadan, Nigeria"). No street address is published. */
export const BUSINESS_ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Ibadan",
  addressRegion: "Oyo",
  addressCountry: "NG",
} as const;

export const CONTACT_EMAIL = "info@brigadely.com";

/** The Brigadely wordmark (public/img/logo1.png, 1334 × 341), as used in the header. */
export const LOGO_URL = `${SITE_URL}/img/logo1.png`;

/**
 * Default share image (public/og-image.png). Absolute, because a page that sets
 * its own `openGraph` replaces the root layout's entirely (Next.js merges
 * metadata shallowly), so every such page must list an image itself.
 */
export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "Brigadely: every payment out of your business, on one ledger",
};

/** Brigadely's social profiles: the footer icons and the Organization schema's `sameAs`. */
export const SOCIAL_PROFILES = [
  { name: "Facebook", url: "https://www.facebook.com/people/Brigadely/61591625181991/" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/brigadely" },
  { name: "Instagram", url: "https://www.instagram.com/getbrigadely/" },
] as const;
