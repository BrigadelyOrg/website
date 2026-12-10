import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { BUTTON_ON_GREEN, BUTTON_ON_GREEN_SECONDARY, BUTTON_PRIMARY, BUTTON_SECONDARY } from "@/components/pages/styles";
import { FEATURE_NAV, type FeatureSlug } from "@/content/navigation";
import type { StockKey } from "@/content/stockImages";
import { SIGNUP_URL, TRIAL_CTA, TRIAL_DAYS, TRIAL_LABEL } from "@/lib/site";
import { cn } from "@/lib/utils";

import PeopleColumns from "./PeopleColumns";


export type CtaStage = "educational" | "consideration" | "decision";

type CtaProps = {
  stage: CtaStage;
  heading?: string | null;
  body?: string | null;
  /** consideration: the product page to show. */
  product?: FeatureSlug | null;
  /** educational: the guide to recommend. */
  guide?: { title: string; href: string } | null;
  /** For analytics: where the CTA is. */
  placement?: string;
  /** light: a pale green card (articles). dark: the Brand Green closing band, with people, at the end of a page. */
  tone?: "light" | "dark";
  /** dark: whose photo is in the middle of the band. */
  lead?: StockKey;
  className?: string;
};

/**
 * A call to action for the reader's stage (Phase D of the SEO brief):
 * - educational: a related guide;
 * - consideration: how a product works, and pricing;
 * - decision: free trial and demo (never more than two buttons).
 * Used in articles (after the introduction, and by editors through the "Call to
 * action" block) and anywhere else a page needs one.
 */
export default function Cta({ stage, heading, body, product, guide, placement = "cta", tone = "light", lead, className }: CtaProps) {
  const productNav = product ? FEATURE_NAV[product] : null;

  const defaults: Record<CtaStage, { heading: string; body: string }> = {
    educational: {
      heading: guide ? `Read next: ${guide.title}` : "Look up any payroll, tax or finance term",
      body: guide ? "A related guide from Brigadely." : "Plain-English definitions in the Brigadely glossary.",
    },
    consideration: {
      heading: productNav ? `See how Brigadely handles ${productNav.name.toLowerCase()}` : "See how Brigadely works",
      body: "Every payment out of your business, on one ledger.",
    },
    decision: {
      heading: tone === "dark" ? "Good people deserve to be paid on time." : "Run it on Brigadely",
      body:
        tone === "dark"
          ? "Your staff, your suppliers, the freelancer who saved the launch. Pay all of them from one ledger."
          : `Start a ${TRIAL_LABEL} or book a demo.`,
    },
  };

  const dark = tone === "dark";
  const primary = dark ? BUTTON_ON_GREEN : BUTTON_PRIMARY;
  const secondary = dark ? BUTTON_ON_GREEN_SECONDARY : BUTTON_SECONDARY;

  const words = (
    <>
      <p
        className={cn(
          "text-balance font-sans font-bold",
          dark ? "text-[2rem] leading-[1.2] text-white md:text-[2.75rem] md:leading-[1.14]" : "text-xl leading-[1.3] text-ink md:text-[1.375rem]",
        )}
      >
        {heading || defaults[stage].heading}
      </p>
      <p className={cn("max-w-xl font-sans leading-[1.55]", dark ? "mt-5 text-lg text-white" : "mt-2 text-[15px] text-gray-700")}>
        {body || defaults[stage].body}
      </p>
      <div className={cn("flex flex-wrap gap-3", dark ? "mt-9" : "mt-6")}>
        {stage === "educational" && (
          <Link href={guide?.href ?? "/glossary"} className={secondary} data-track-cta={`cta:${placement}:guide`}>
            {guide ? "Read the guide" : "Browse the glossary"} <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        )}
        {stage === "consideration" && (
          <>
            <Link href={productNav?.href ?? "/#how-it-works"} className={primary} data-track-cta={`cta:${placement}:product`}>
              {productNav ? `See ${productNav.name}` : "See how it works"} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href="/pricing" className={secondary} data-track-cta={`cta:${placement}:pricing`}>
              View pricing
            </Link>
          </>
        )}
        {stage === "decision" && (
          <>
            <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={primary}>
              {TRIAL_CTA}
            </Link>
            <Link href="/book-a-demo" className={secondary} data-track-cta={`cta:${placement}:demo`}>
              Book a demo
            </Link>
          </>
        )}
      </div>
      {dark && stage === "decision" && <p className="mt-5 font-sans text-sm text-white">{TRIAL_DAYS} days free. No commitment required.</p>}
    </>
  );

  if (!dark) return <aside className={cn("not-prose rounded-xl bg-brand-50 p-6 md:p-8", className)}>{words}</aside>;

  return (
    // overflow-clip, not hidden: the portraits follow the page's scroll (globals.css).
    <aside className={cn("not-prose people-scene relative overflow-clip rounded-2xl bg-primary", className)}>
      {/* From 1360px the band's own edge leaves the gutter, and the words line up with the page's content. */}
      {/* Below 1280px (phones and tablets) the words only, to keep the band short. */}
      <div className="mx-auto grid max-w-7xl xl:min-h-[25rem] xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] xl:gap-12">
        <div className="self-center px-6 py-12 sm:px-10 xl:py-14 xl:pr-0 [@media(min-width:1360px)]:pl-0">{words}</div>
        <div className="relative max-xl:hidden xl:mr-10 [@media(min-width:1360px)]:mr-0">
          <PeopleColumns lead={lead} />
        </div>
      </div>
    </aside>
  );
}
