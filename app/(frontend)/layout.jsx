import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ROBOTS_INDEX } from "@/lib/metadata";
import { DEFAULT_OG_IMAGE, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import { getComparisonsMenu, getSolutionsMenu } from "@/lib/pages/menu";
import AnalyticsLoader from "@/components/consent/AnalyticsLoader";
import ConsentBanner from "@/components/consent/ConsentBanner";
import { CtaTracker } from "./CtaTracker";

// GTM and the optional GA4 tag load in components/consent/AnalyticsLoader.tsx, only after consent.


// The brand typeface (Brand Identity 2026). latin-ext carries the naira sign (₦).
const plex = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://brigadely.com"),
  title: {
    default: SITE_TITLE,
    template: "%s | Brigadely",
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: "Brigadely Technologies Limited" }],
  creator: "Brigadely Technologies Limited",
  publisher: "Brigadely Technologies Limited",
  // Every page also sets its own (lib/metadata.ts buildMetadata); this is the fallback.
  robots: ROBOTS_INDEX,
  // No `url` here and no `alternates.canonical`: every page inherits these, and
  // pages without their own would otherwise point search engines at the home page.
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Brigadely",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "lxaQGgB1OXE_xWT41exVTkpQFJ7TOCk0zklIov8Bjcc",
    // other: { "msvalidate.01": "[VERIFY: Bing Webmaster Tools token]" },
  },
};

// Every page shows the CMS "Who it's for" menu in its header, so pages that
// would otherwise be fully static regenerate at least every 10 minutes (and at
// once when the menu or a solution page is saved: lib/pages/menu-cache.ts).
export const revalidate = 600;

export default async function RootLayout({ children }) {
  const [solutionGroups, comparisons] = await Promise.all([getSolutionsMenu(), getComparisonsMenu()]);
  return (
    <html lang="en-NG">
      <head>
        {/* Calendly's widget loads only when a booking button is used (components/CalendlyButton.jsx).
            GTM loads only after cookie consent (components/consent/AnalyticsLoader.tsx). */}
      </head>
      <body
        className={`${plex.variable} antialiased`}
      >
        {/* On every page: the WebSite and the Organization behind it (lib/structured-data.ts). */}
        <JsonLd data={websiteSchema} />
        <JsonLd data={organizationSchema} />
        {/* Analytics only after cookie consent; CTA, sign-up and booking events. */}
        <AnalyticsLoader />
        <CtaTracker />
        <Header solutionGroups={solutionGroups} comparisons={comparisons} />
        {children}
        <Footer solutionGroups={solutionGroups} />
        <ConsentBanner />
      </body>
    </html>
  );
}
