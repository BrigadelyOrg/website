import Hero from "@/components/Hero";
import ProductTour from "@/components/ProductTour";
import WhoItsFor from "@/components/WhoItsFor";
import ComplianceTable from "@/components/ComplianceTable";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/Faq";
import ClosingCTA from "@/components/ClosingCTA";
import { JsonLd } from "@/components/JsonLd";
import { homepageFaqSchema } from "@/lib/homepage-faqs";
import {
  BUSINESS_ADDRESS,
  CONTACT_EMAIL,
  DEFAULT_OG_IMAGE,
  LOGO_URL,
  ORGANIZATION_ID,
  SITE_DESCRIPTION,
  SITE_SUMMARY,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_PROFILES,
} from "@/lib/site";

/**
 * The search result title: the queries Nigerian buyers type ("payroll",
 * "statutory compliance", "Nigeria") first, the brand last. It describes what
 * you do with Brigadely, not a product category, so the "financial OS"
 * positioning (the share title and description) still holds. About 55
 * characters, so Google shows it whole.
 */
const TITLE = "Payroll & Statutory Compliance in Nigeria | Brigadely";

const NIGERIA = { "@type": "Country", name: "Nigeria" };

// The street address isn't published, so the address stops at the city.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Brigadely",
  legalName: "Brigadely Technologies Limited",
  url: SITE_URL,
  logo: LOGO_URL,
  description: SITE_SUMMARY,
  email: CONTACT_EMAIL,
  address: BUSINESS_ADDRESS,
  areaServed: NIGERIA,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: CONTACT_EMAIL,
    areaServed: "NG",
    availableLanguage: "English",
  },
  sameAs: SOCIAL_PROFILES.map((profile) => profile.url),
};

/**
 * No `offers` or ratings: the price depends on headcount (a single figure would
 * mislead), and there are no published reviews to cite. Google shows software
 * rich results only with ratings, so this block describes the product rather
 * than chasing a rich result. `featureList` names only what is live today (NHF
 * and NSITF remittance aren't).
 */
const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: "Brigadely",
  url: SITE_URL,
  description: SITE_SUMMARY,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Payroll, statutory remittance and business payments",
  operatingSystem: "Web",
  countriesSupported: "NG",
  inLanguage: "en-NG",
  featureList: [
    "Payroll with payslips",
    "PAYE remittance",
    "Pension remittance",
    "Vendor and bill payments",
    "Expense management and staff claims",
    "Contractor payments",
    "Asset management",
  ],
  publisher: { "@id": ORGANIZATION_ID },
};

export const metadata = {
  title: TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  // Setting `openGraph` replaces the root layout's, so it repeats everything a
  // share preview needs. Shares lead with the brand and positioning.
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Brigadely",
    locale: "en_NG",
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
};

export default function Home() {
  return (
    <main>
      <JsonLd data={organizationSchema} />
      <JsonLd data={softwareSchema} />
      <JsonLd data={homepageFaqSchema()} />
      <Hero />
      <ProductTour />
      <WhoItsFor />
      {/* <ComplianceTable /> */}
      <HowItWorks />
      <FAQ />
      <ClosingCTA />
    </main>
  );
}
