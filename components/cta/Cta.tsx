import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { GridBackdrop } from "@/components/pages/styles";
import { FEATURE_NAV, type FeatureSlug } from "@/content/navigation";
import { SIGNUP_URL, TRIAL_CTA, TRIAL_LABEL } from "@/lib/site";
import { cn } from "@/lib/utils";


export type CtaStage = "educational" | "consideration" | "decision";

const FOCUS_RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";
const PRIMARY = `inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-6 py-3.5 font-sans text-sm font-semibold text-white transition hover:bg-primary-dark ${FOCUS_RING}`;
const SECONDARY = `inline-flex items-center justify-center gap-1.5 rounded-full border border-[#111111]/20 bg-white px-6 py-3.5 font-sans text-sm font-semibold text-[#111111] transition hover:border-[#111111]/50 ${FOCUS_RING}`;
const SECONDARY_DARK =
  "inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 px-6 py-3.5 font-sans text-sm font-semibold text-white transition hover:border-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3A8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B3D26]";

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
  /** light: a bone card (articles). dark: the deep green closing band at the end of a page. */
  tone?: "light" | "dark";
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
export default function Cta({ stage, heading, body, product, guide, placement = "cta", tone = "light", className }: CtaProps) {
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
      heading: "Run it on Brigadely",
      body: `Start a ${TRIAL_LABEL} or book a demo.`,
    },
  };

  const dark = tone === "dark";
  const secondary = dark ? SECONDARY_DARK : SECONDARY;

  return (
    <aside
      className={cn(
        "not-prose",
        dark
          ? "relative overflow-hidden rounded-[28px] bg-[#0B3D26] px-7 py-14 sm:px-12 md:py-16 lg:px-16"
          : "rounded-3xl bg-[#F4EFE4] p-7 md:p-9",
        className,
      )}
    >
      {dark && (
        <>
          <GridBackdrop tone="dark" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[#7DD3A8]/20 blur-[100px]" />
        </>
      )}
      <p
        className={cn(
          "relative text-balance font-sans font-black tracking-[-0.02em]",
          dark ? "max-w-2xl text-3xl leading-[1.02] text-white md:text-5xl md:tracking-[-0.03em]" : "text-xl leading-snug text-[#111111] md:text-2xl",
        )}
      >
        {heading || defaults[stage].heading}
      </p>
      <p className={cn("relative max-w-xl font-sans leading-relaxed", dark ? "mt-5 text-base text-white/75" : "mt-2 text-[15px] text-gray-600")}>
        {body || defaults[stage].body}
      </p>
      <div className={cn("relative flex flex-wrap gap-3", dark ? "mt-9" : "mt-6")}>
        {stage === "educational" && (
          <Link href={guide?.href ?? "/glossary"} className={secondary} data-track-cta={`cta:${placement}:guide`}>
            {guide ? "Read the guide" : "Browse the glossary"} <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        )}
        {stage === "consideration" && (
          <>
            <Link href={productNav?.href ?? "/#how-it-works"} className={PRIMARY} data-track-cta={`cta:${placement}:product`}>
              {productNav ? `See ${productNav.name}` : "See how it works"} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href="/pricing" className={secondary} data-track-cta={`cta:${placement}:pricing`}>
              View pricing
            </Link>
          </>
        )}
        {stage === "decision" && (
          <>
            <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={PRIMARY}>
              {TRIAL_CTA}
            </Link>
            <Link href="/book-a-demo" className={secondary} data-track-cta={`cta:${placement}:demo`}>
              Book a demo
            </Link>
          </>
        )}
      </div>
    </aside>
  );
}
