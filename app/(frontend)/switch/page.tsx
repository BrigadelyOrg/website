import Link from "next/link";

import Cta from "@/components/cta/Cta";
import DemoLink from "@/components/cta/DemoLink";
import { EYEBROW, H2, PANEL_WIDTH } from "@/components/features/shared";
import HowItWorks from "@/components/HowItWorks";
import { JsonLd } from "@/components/JsonLd";
import Emphasis from "@/components/pages/Emphasis";
import Photo from "@/components/pages/Photo";
import ProductScreen from "@/components/pages/ProductScreen";
import { Backdrop, BUTTON_PRIMARY, BUTTON_SECONDARY, H1, TrustedLogos } from "@/components/pages/styles";
import SwitchStage from "@/components/pages/switch/SwitchStage";
import VersusCards from "@/components/pages/switch/VersusCards";
import VersusSection from "@/components/pages/switch/VersusSection";
import Testimonials from "@/components/Testimonials";
import { SWITCH_NAV } from "@/content/navigation";
import { ADVANTAGES, BY_HAND, SWITCH_CLOSING, SWITCH_HERO } from "@/content/switch";
import { buildMetadata } from "@/lib/metadata";
import { getComparisonCards, type ComparisonCard } from "@/lib/pages/queries";
import { SIGNUP_URL, TRIAL_CTA } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

// Rendered per request from cached data, so a page published in the CMS appears at once.
export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  path: SWITCH_NAV.href,
  title: "Switch to Brigadely: How We Compare in Nigeria",
  absoluteTitle: true,
  description:
    "Compare Brigadely with spreadsheets and other providers in Nigeria: payroll, PAYE and pension, supplier payments and what it takes to move over.",
});

/**
 * "Switch to Brigadely": the hub for the competitor pages in the CMS. The
 * hero's switch, a card per competitor, what changes when you stop doing it
 * yourself, how moving works, and the closing band. Words: content/switch.ts.
 */
export default async function SwitchPage() {
  const pages = await getComparisonCards().catch((error): ComparisonCard[] => {
    console.error("switch: could not load the competitor pages", error);
    return [];
  });

  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: SWITCH_NAV.name, path: SWITCH_NAV.href }])} />

      <section className="relative overflow-hidden bg-gray-100 px-3 pb-6 pt-28 lg:px-4 lg:pt-36">
        <Backdrop />
        <div className="relative mx-auto max-w-3xl px-3 text-center">
          <p className={cn(EYEBROW, "text-primary-dark")}>{SWITCH_HERO.eyebrow}</p>
          <h1 className={cn(H1, "mt-5")}>
            <Emphasis text={SWITCH_HERO.heading} emphasis={SWITCH_HERO.emphasis} />
          </h1>
          <p className="mx-auto mt-6 max-w-[38rem] text-balance font-sans text-lg leading-[1.55] text-gray-700">{SWITCH_HERO.body}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={BUTTON_PRIMARY}>
              {TRIAL_CTA}
            </Link>
            <DemoLink className={BUTTON_SECONDARY} />
          </div>
        </div>
        <div className={cn(PANEL_WIDTH, "mt-20")}>
          <SwitchStage
            photo={<Photo name="accounting-firms" alt="" priority sizes="(min-width: 1408px) 88rem, 100vw" aspect={1} focus="56% 38%" />}
            ledger={<ProductScreen name="ledger" sizes="22rem" />}
          />
        </div>
      </section>

      <TrustedLogos className="border-b border-gray-200" />

      <section aria-labelledby="compare-heading" className="px-6 py-24 md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 id="compare-heading" className={cn(H2, "max-w-2xl text-ink")}>
            What are you <span className="text-primary">switching from?</span>
          </h2>
          <div className="mt-12">
            <VersusCards pages={pages} />
          </div>
        </div>
      </section>

      <div className="border-t border-gray-200 py-10 md:py-12">
        {ADVANTAGES.map((advantage, index) => (
          <VersusSection key={advantage.product} id={`advantage-${index + 1}`} index={index} other={BY_HAND} {...advantage} />
        ))}
      </div>

      <div className="border-t border-gray-200">
        <HowItWorks />
      </div>
      <Testimonials />

      <div className="px-3 pb-6 lg:px-4">
        <Cta stage="decision" tone="dark" placement="switch-end" {...SWITCH_CLOSING} className={PANEL_WIDTH} />
      </div>
    </main>
  );
}
