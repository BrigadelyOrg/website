import Hero from "@/components/Hero";
import ProductTour from "@/components/ProductTour";
import WhoItsFor from "@/components/WhoItsFor";
import ComplianceTable from "@/components/ComplianceTable";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/Faq";
import ClosingCTA from "@/components/ClosingCTA";
import Testimonials from "@/components/Testimonials";
import { JsonLd } from "@/components/JsonLd";
import { homepageFaqSchema } from "@/lib/homepage-faqs";
import { buildMetadata } from "@/lib/metadata";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { softwareApplicationSchema } from "@/lib/structured-data";

// Regenerated every 10 minutes (and when a case study is saved) so CMS testimonials appear without a deploy.
export const revalidate = 600;

// The home page's title and description are the site defaults (lib/site.ts).
export const metadata = buildMetadata({ path: "/", title: SITE_TITLE, absoluteTitle: true, description: SITE_DESCRIPTION });

export default function Home() {
  return (
    <main>
      <JsonLd data={softwareApplicationSchema} />
      <JsonLd data={homepageFaqSchema()} />
      <Hero />
      <ProductTour />
      <WhoItsFor />
      {/* Hidden until a customer-approved quote is published in /admin → Case studies. */}
      <Testimonials />
      {/* <ComplianceTable /> */}
      <HowItWorks />
      <FAQ />
      <ClosingCTA />
    </main>
  );
}
