import Hero from "@/components/Hero";
import ProductTour from "@/components/ProductTour";
import WhoItsFor from "@/components/WhoItsFor";
import ComplianceTable from "@/components/ComplianceTable";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/Faq";
import ClosingCTA from "@/components/ClosingCTA";
import { JsonLd } from "@/components/JsonLd";
import { homepageFaqSchema } from "@/lib/homepage-faqs";
import { buildMetadata } from "@/lib/metadata";
import {
  BUSINESS_ADDRESS,
  CONTACT_EMAIL,
  LOGO_URL,
  ORGANIZATION_ID,
  SITE_DESCRIPTION,
  SITE_SUMMARY,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_PROFILES,
} from "@/lib/site";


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

// The home page's title and description are the site defaults (lib/site.ts).
export const metadata = buildMetadata({ path: "/", title: SITE_TITLE, absoluteTitle: true, description: SITE_DESCRIPTION });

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
