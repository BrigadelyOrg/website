import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { FEATURE_NAV, type FeatureSlug } from "@/content/navigation";
import { SIGNUP_URL, TRIAL_CTA, TRIAL_LABEL, WHATSAPP_GROUP_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

import WhatsAppButton from "./WhatsAppButton";

export type CtaStage = "educational" | "consideration" | "decision";

const FOCUS_RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";
const PRIMARY = `inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-6 py-3.5 font-sans text-sm font-semibold text-white transition hover:bg-primary-dark ${FOCUS_RING}`;
const SECONDARY = `inline-flex items-center justify-center gap-1.5 rounded-full border border-[#111111]/20 bg-white px-6 py-3.5 font-sans text-sm font-semibold text-[#111111] transition hover:border-[#111111]/50 ${FOCUS_RING}`;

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
  className?: string;
};

/**
 * A call to action for the reader's stage (Phase D of the SEO brief):
 * - educational: a related guide;
 * - consideration: how a product works, and pricing;
 * - decision: free trial, demo, WhatsApp.
 * Used in articles (after the introduction, and by editors through the "Call to
 * action" block) and anywhere else a page needs one.
 */
export default function Cta({ stage, heading, body, product, guide, placement = "cta", className }: CtaProps) {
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
      body: WHATSAPP_GROUP_URL
        ? `Start a ${TRIAL_LABEL}, book a demo, or join our WhatsApp group.`
        : `Start a ${TRIAL_LABEL} or book a demo.`,
    },
  };

  return (
    <aside className={cn("not-prose rounded-3xl bg-[#F4EFE4] p-7 md:p-9", className)}>
      <p className="text-balance font-sans text-xl font-black leading-snug tracking-[-0.02em] text-[#111111] md:text-2xl">
        {heading || defaults[stage].heading}
      </p>
      <p className="mt-2 max-w-xl font-sans text-[15px] leading-relaxed text-gray-600">{body || defaults[stage].body}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {stage === "educational" && (
          <Link href={guide?.href ?? "/glossary"} className={SECONDARY} data-track-cta={`cta:${placement}:guide`}>
            {guide ? "Read the guide" : "Browse the glossary"} <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        )}
        {stage === "consideration" && (
          <>
            <Link href={productNav?.href ?? "/#how-it-works"} className={PRIMARY} data-track-cta={`cta:${placement}:product`}>
              {productNav ? `See ${productNav.name}` : "See how it works"} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href="/pricing" className={SECONDARY} data-track-cta={`cta:${placement}:pricing`}>
              View pricing
            </Link>
          </>
        )}
        {stage === "decision" && (
          <>
            <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={PRIMARY}>
              {TRIAL_CTA}
            </Link>
            <Link href="/book-a-demo" className={SECONDARY} data-track-cta={`cta:${placement}:demo`}>
              Book a demo
            </Link>
            <WhatsAppButton placement={placement} />
          </>
        )}
      </div>
    </aside>
  );
}
