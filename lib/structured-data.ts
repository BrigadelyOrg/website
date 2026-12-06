/**
 * JSON-LD shared across pages (render with components/JsonLd). Nodes refer to
 * each other by `@id`, so search engines read them as one Organization, one
 * WebSite and one SoftwareApplication wherever they appear.
 */
import { PLANS, staffRange, VAT_LABEL, withYearlySaving } from "../content/pricing";
import {
  BUSINESS_ADDRESS,
  CONTACT_EMAIL,
  LOGO_URL,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_SUMMARY,
  SITE_URL,
  SOCIAL_PROFILES,
  WEBSITE_ID,
} from "./site";

export const SOFTWARE_ID = `${SITE_URL}/#software`;

const NIGERIA = { "@type": "Country", name: "Nigeria" };

/** On every page (root layout). */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en-NG",
  publisher: { "@id": ORGANIZATION_ID },
};

/** On every page (root layout). The street address isn't published, so the address stops at the city. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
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
 * One offer per plan, from content/pricing.ts: the monthly platform fee, the
 * same fee billed annually, and the per-employee fee, all in naira and
 * excluding VAT. Usage-based fees (transfers, extra logins) are left out.
 */
function planOffers() {
  const excludingVat = { priceCurrency: "NGN", valueAddedTaxIncluded: false };
  return PLANS.map((plan) => ({
    "@type": "Offer",
    name: `${plan.name} plan`,
    description: `For ${staffRange(plan)}. Prices exclude ${VAT_LABEL} VAT.`,
    url: `${SITE_URL}/pricing`,
    price: plan.platformFee,
    priceCurrency: "NGN",
    eligibleQuantity: { "@type": "QuantitativeValue", minValue: plan.minStaff, maxValue: plan.maxStaff, unitText: "employees" },
    priceSpecification: [
      { "@type": "UnitPriceSpecification", name: "Platform fee, billed monthly", price: plan.platformFee, unitCode: "MON", ...excludingVat },
      {
        "@type": "UnitPriceSpecification",
        name: "Platform fee, billed annually",
        price: withYearlySaving(plan.platformFee, plan) * 12,
        unitCode: "ANN",
        ...excludingVat,
      },
      {
        "@type": "UnitPriceSpecification",
        name: "Per employee paid, per month",
        price: plan.perEmployee,
        unitCode: "MON",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitText: "employee" },
        ...excludingVat,
      },
    ],
  }));
}

/**
 * On the home page and /pricing. No ratings: there are no published reviews.
 * `featureList` names only what is live today (see content/capabilities.ts).
 */
export const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": SOFTWARE_ID,
  name: SITE_NAME,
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
  offers: planOffers(),
  publisher: { "@id": ORGANIZATION_ID },
};

/** A trail from the home page: [{ name: "Pricing", path: "/pricing" }]. */
export function breadcrumbSchema(trail: readonly { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}
