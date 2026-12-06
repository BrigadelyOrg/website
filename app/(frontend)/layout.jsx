import { Inter, Libre_Baskerville } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ROBOTS_INDEX } from "@/lib/metadata";
import { DEFAULT_OG_IMAGE, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import AnalyticsLoader from "@/components/consent/AnalyticsLoader";
import ConsentBanner from "@/components/consent/ConsentBanner";
import { CtaTracker } from "./CtaTracker";

// GTM and the optional GA4 tag load in components/consent/AnalyticsLoader.tsx, only after consent.


// --- Google fonts (primary system, matches Bujeti design standard) ---
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-libre-baskerville",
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

export default function RootLayout({ children }) {
  return (
    <html lang="en-NG">
      <head>
        {/* Calendly's widget loads only when a booking button is used (components/CalendlyButton.jsx).
            GTM loads only after cookie consent (components/consent/AnalyticsLoader.tsx). */}
      </head>
      <body
        className={`${inter.variable} ${libreBaskerville.variable} antialiased`}
      >
        {/* On every page: the WebSite and the Organization behind it (lib/structured-data.ts). */}
        <JsonLd data={websiteSchema} />
        <JsonLd data={organizationSchema} />
        {/* Analytics only after cookie consent; CTA, sign-up and booking events. */}
        <AnalyticsLoader />
        <CtaTracker />
        <Header />
        {children}
        <Footer />
        <ConsentBanner />
      </body>
    </html>
  );
}
