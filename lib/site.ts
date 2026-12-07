import { whatsappGroupUrl } from "./whatsapp";

/**
 * Site-wide facts, each defined once. Pricing lives in content/pricing.ts and
 * statutory capabilities in content/capabilities.ts.
 */

export const SITE_NAME = "Brigadely";

/** Public origin, used to build absolute URLs (canonical links, Open Graph, sitemap). */
export const SITE_URL = "https://brigadely.com";

/** Product sign-up, the primary conversion link across the marketing site. */
export const SIGNUP_URL = "https://app.brigadely.com/signup";
export const SIGNIN_URL = "https://app.brigadely.com/signin";

/** The 30-minute demo call (opened in Calendly's pop-up by components/CalendlyButton.jsx). */
export const DEMO_URL = "https://calendly.com/brigadely-info/30min";

/** Length of the free trial, on every plan. Every mention of it on the site reads this. */
export const TRIAL_DAYS = 30;
/** "30-day free trial". */
export const TRIAL_LABEL = `${TRIAL_DAYS}-day free trial`;
/** The sign-up button: "Start free - 30 days". */
export const TRIAL_CTA = `Start free - ${TRIAL_DAYS} days`;

/**
 * Brigadely's WhatsApp group invite link (NEXT_PUBLIC_WHATSAPP_GROUP_URL, e.g.
 * https://chat.whatsapp.com/AbCdEf123). Empty until it is set; the WhatsApp
 * buttons stay hidden while it is.
 */
export const WHATSAPP_GROUP_URL = whatsappGroupUrl(process.env.NEXT_PUBLIC_WHATSAPP_GROUP_URL);

/**
 * What Brigadely is, in one line: the structured data's `description` and the
 * start of the meta description. Brigadely is live in Nigeria only, so the
 * copy names Nigeria (searchers add "Nigeria" to payroll and PAYE queries).
 * Positioning: a financial OS. "Software" is for search, in the home title and
 * the payroll headline (Selim, 7 December 2026).
 */
export const SITE_SUMMARY =
  "Brigadely is the financial OS for Nigerian businesses. Run payroll, remit PAYE and pension, and pay vendors on one ledger.";

/** The site-wide meta description (root layout and home page); under 155 characters, so Google shows it whole. */
export const SITE_DESCRIPTION = `Pay salaries, remit PAYE and pension, pay suppliers and reimburse expenses from one ledger. Built for Nigerian businesses. ${TRIAL_DAYS}-day free trial.`;

/** The home page's title, and the default for any page without one. */
export const SITE_TITLE = `${SITE_NAME} | Payroll, PAYE & Spend Management Software for Nigeria`;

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
