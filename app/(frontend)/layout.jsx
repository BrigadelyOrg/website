import { Inter, Libre_Baskerville } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { DEFAULT_OG_IMAGE, ORGANIZATION_ID, SITE_DESCRIPTION, SITE_TITLE, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { CtaTracker } from "./CtaTracker";

const GTM_ID = "GTM-NQPV8M79";

// Optional GA4 tag (gtag.js), rendered only when NEXT_PUBLIC_GA_MEASUREMENT_ID is
// set. Only this (frontend) layout loads it, so /admin activity is never tracked.
// The GTM container above already sends page views to GA4 (G-4ZN7WY06BD): don't
// set this to that same ID, or every page view is counted twice.
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// Site-wide. The Organization schema is on the home page (app/(frontend)/page.jsx);
// `publisher` points at it by id, which search engines resolve across pages.
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "Brigadely",
  url: SITE_URL,
  inLanguage: "en-NG",
  publisher: { "@id": ORGANIZATION_ID },
};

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
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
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
    creator: "@brigadely",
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
        <link
          href="https://assets.calendly.com/assets/external/widget.css"
          rel="stylesheet"
        />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="afterInteractive"
        />
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${libreBaskerville.variable} antialiased`}
      >
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <JsonLd data={websiteSchema} />
        {/* GA4 `cta_click` conversion events for sign-up and booking clicks. */}
        <CtaTracker />
        <Header />
        {children}
        <Footer />
      </body>
      {GA_MEASUREMENT_ID ? <GoogleAnalytics gaId={GA_MEASUREMENT_ID} /> : null}
    </html>
  );
}
