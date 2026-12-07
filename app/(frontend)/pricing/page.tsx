import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";

import Cta from "@/components/cta/Cta";
import DemoLink from "@/components/cta/DemoLink";
import { JsonLd } from "@/components/JsonLd";
import Testimonials from "@/components/Testimonials";
import { EYEBROW, FOCUS_RING, H2, ON_DARK_ACCENT, PANEL_WIDTH } from "@/components/features/shared";
import { CategoryMark } from "@/components/pages/markers";
import { Backdrop, GLASS_DARK, INK_BAND, StateDot, TrustedLogos } from "@/components/pages/styles";
import { BillingProvider, BillingSwitch, ByBilling } from "@/components/pricing/Billing";
import CostEstimator from "@/components/pricing/CostEstimator";
import { COMING_SOON } from "@/content/capabilities";
import {
  EVERY_PLAN_RULES,
  INCLUDED,
  PROMISES,
  MAX_STAFF,
  MAX_YEARLY_SAVING,
  PLAN_ROWS,
  PLANS,
  naira,
  staffRange,
  withYearlySaving,
  type ByPeriod,
  type Plan,
} from "@/content/pricing";
import { buildMetadata } from "@/lib/metadata";
import { SIGNUP_URL, TRIAL_CTA, TRIAL_LABEL } from "@/lib/site";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

const TITLE = "Pricing and Plans";
/** "Starter, Growth and Scale". */
const planNames = PLANS.map((p) => p.name).join(", ").replace(/, ([^,]*)$/, " and $1");
const DESCRIPTION =
  `Brigadely pricing in naira: ${planNames} plans for Nigerian businesses. Flat transfer fees, pension remittance included and a ${TRIAL_LABEL}.`;

// Regenerated every 10 minutes (and when a case study is saved) for CMS testimonials.
export const revalidate = 600;

// Indexed and in the sitemap since 2026-11-27.
export const metadata: Metadata = buildMetadata({ path: "/pricing", title: TITLE, description: DESCRIPTION });

/** Text that may differ between annual and monthly billing. */
function Period({ value }: { value: string | ByPeriod }) {
  return typeof value === "string" ? <>{value}</> : <ByBilling annual={value.annual} monthly={value.monthly} />;
}

function SignupButton({ featured, className }: { featured?: boolean; className?: string }) {
  return (
    <Link
      href={SIGNUP_URL}
      target="_blank"
      rel="noopener"
      className={cn(
        "inline-flex justify-center rounded-lg font-sans text-[15px] font-semibold transition duration-200",
        // Both styles have a border, so filled and outlined buttons are the same height.
        featured
          ? "border border-primary bg-primary text-white hover:border-primary-dark hover:bg-primary-dark"
          : "border border-[#0A0A0A]/15 bg-white text-[#0A0A0A] hover:border-[#0A0A0A]/40",
        FOCUS_RING,
        className,
      )}
    >
      {TRIAL_CTA}
    </Link>
  );
}

/**
 * The cards and the comparison in one grid. From lg, a label column sits on
 * the left and each plan is a column whose rows line up through CSS subgrid
 * (--rows: the header plus one per PLAN_ROWS entry). Below lg each plan is a
 * card with its rows labelled. The labels are in every plan's own list too
 * (visually hidden from lg), so screen readers get each plan in full.
 */
function PlanGrid() {
  const gridVars = { "--rows": PLAN_ROWS.length + 1, "--body-rows": PLAN_ROWS.length } as CSSProperties;
  const rowCell = "border-t border-gray-100 px-6 py-4 sm:px-8 lg:px-5";

  return (
    // relative: the visually hidden labels are positioned against this, not the page.
    <div
      style={gridVars}
      className="relative grid gap-3 lg:grid-cols-[minmax(11rem,0.7fr)_repeat(3,minmax(0,1fr))] lg:gap-0 lg:overflow-hidden lg:rounded-xl lg:border lg:border-gray-200 lg:bg-white"
    >
      <div aria-hidden="true" className="hidden lg:grid lg:grid-rows-subgrid lg:[grid-row:span_var(--rows)]">
        <div />
        {PLAN_ROWS.map((row) => (
          <div key={row.label} className={cn(rowCell, "flex flex-col justify-center bg-[#FAFAFA] font-sans")}>
            <span className="text-sm font-semibold text-[#0A0A0A]">{row.label}</span>
            {row.sub && <span className="mt-0.5 text-xs leading-snug text-gray-600">{row.sub}</span>}
          </div>
        ))}
      </div>

      {PLANS.map((plan) => (
        <PlanColumn key={plan.name} plan={plan} rowCell={rowCell} />
      ))}
    </div>
  );
}

function PlanColumn({ plan, rowCell }: { plan: Plan; rowCell: string }) {
  const annualFee = withYearlySaving(plan.platformFee, plan);
  const headingId = `plan-${plan.name.toLowerCase()}`;

  return (
    <article
      aria-labelledby={headingId}
      // Below lg, a card of its own; from lg, a column of the shared table.
      className="grid overflow-hidden rounded-xl border border-gray-200 bg-white lg:grid-rows-subgrid lg:rounded-none lg:border-0 lg:border-l lg:[grid-row:span_var(--rows)]"
    >
      <div className="flex flex-col p-6 sm:p-8 lg:p-6 xl:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 id={headingId} className="font-sans text-xl font-bold tracking-[-0.01em] text-[#0A0A0A]">
            {plan.name}
          </h3>
          <span className="rounded-full bg-[#F5F5F5] px-3 py-1 font-sans text-xs font-semibold text-gray-700">
            {staffRange(plan)}
          </span>
        </div>

        <p className="mt-8 font-sans">
          <span className="text-[2.75rem] font-bold leading-none tracking-[-0.01em] text-[#0A0A0A] lg:text-[2.125rem] xl:text-[2.5rem]">
            <ByBilling annual={naira(annualFee)} monthly={naira(plan.platformFee)} />
          </span>
          <span className="ml-1.5 text-sm font-medium text-gray-600">/ month</span>
        </p>
        <p className="mt-2 font-sans text-sm text-gray-600">
          <ByBilling
            annual={`Platform fee, billed yearly at ${naira(annualFee * 12)}`}
            monthly="Platform fee, billed monthly"
          />
        </p>
        <p className="mt-3 font-sans text-xs font-semibold">
          <ByBilling
            annual={<span className="rounded-full bg-brand-mint px-2.5 py-1 text-primary-dark">You save {plan.yearlySaving}%</span>}
            monthly={
              <span className="rounded-full bg-gray-100 px-2.5 py-1 text-gray-600">
                Save {plan.yearlySaving}% with annual billing
              </span>
            }
          />
        </p>

        <p className="mt-6 rounded-xl bg-brand-mint px-4 py-3 font-sans text-sm text-[#0A0A0A]">
          <span className="font-bold text-primary-dark">+ {naira(plan.perEmployee)}</span> per employee paid, per month
        </p>

        <div className="mt-auto pt-6">
          <SignupButton featured={plan.featured} className="w-full px-6 py-3.5" />
        </div>
      </div>

      <dl className="grid lg:grid-rows-subgrid lg:[grid-row:span_var(--body-rows)]">
        {PLAN_ROWS.map((row) => (
          <div
            key={row.label}
            className={cn(rowCell, "flex items-center justify-between gap-4 font-sans lg:justify-center")}
          >
            <dt className="text-sm text-gray-600 lg:sr-only">
              {row.label}
              {row.sub && <span className="block text-xs text-gray-600">{row.sub}</span>}
            </dt>
            <dd
              className={cn(
                "shrink-0 text-right lg:text-center",
                row.amount ? "text-base font-bold text-[#0A0A0A]" : "text-sm font-semibold text-gray-700",
              )}
            >
              <Period value={row.value(plan)} />
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

/**
 * The price lock, as a promise on Brand Black: the featured plan's price with
 * a "Price locked" tag, then the other things every plan comes with.
 */
function PricePromise() {
  const plan = PLANS.find((p) => p.featured) ?? PLANS[0];
  return (
    <div className="relative flex flex-col overflow-hidden rounded-xl bg-ink p-6 text-white sm:p-8">
      <Backdrop tone="dark" />
      <div aria-hidden="true" className={cn(GLASS_DARK, "relative flex items-center justify-between gap-4 px-5 py-4 font-sans")}>
        <div>
          <p className="text-[13px] text-white/75">{plan.name} plan, a month</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{naira(withYearlySaving(plan.platformFee, plan))}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2 py-1 text-xs font-medium">
          <StateDot />
          Price locked
        </span>
      </div>
      <div className="relative mt-auto pt-12">
        <h3 className="font-sans text-[1.75rem] font-semibold leading-[1.25]">{PROMISES.priceLock.heading}</h3>
        <p className="mt-2 font-sans text-base leading-[1.55] text-white/80">{PROMISES.priceLock.body}</p>
        <ul className="mt-8 space-y-3 border-t border-white/15 pt-6">
          {PROMISES.others.map((promise) => (
            <li key={promise} className="flex items-start gap-2.5 font-sans text-[15px] leading-6">
              <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-[5px] h-3 w-3 shrink-0 text-brand-500" fill="none">
                <path d="M3 8.5l3 3L13 4.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {promise}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function PricingPage() {

  return (
    <main>
      <JsonLd data={softwareApplicationSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Pricing", path: "/pricing" }])} />
      <BillingProvider>
        {/*
          1. Hero and plans, on a bone wash that fades to white behind the
          heading (it starts under the fixed header).
        */}
        <section
          aria-labelledby="pricing-heading"
          className="relative bg-[linear-gradient(180deg,#F5F5F5_0%,#FFFFFF_34rem)] px-6 pt-36 lg:pt-44"
        >
          <Backdrop className="h-[34rem]" />
          <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className={cn(EYEBROW, "text-primary-dark")}>Pricing</p>
            <h1
              id="pricing-heading"
              className="mt-6 text-balance font-sans text-[2.5rem] font-bold leading-[1.1] tracking-[-0.01em] text-[#0A0A0A] sm:text-[3.25rem] xl:text-[3.5rem]"
            >
              Pick the plan that fits your <span className="text-primary">team.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl font-sans text-lg leading-relaxed text-gray-600">
              Brigadely is a financial OS for business. Choose a plan by team size; every fee is listed below.
            </p>
          </div>

          <div className="relative mt-12 flex justify-center">
            <BillingSwitch maxSaving={MAX_YEARLY_SAVING} className="bg-gray-100" />
          </div>

          <div className="relative mx-auto mt-10 max-w-7xl">
            <h2 className="sr-only">Plans</h2>
            <PlanGrid />

            {/* Above the largest plan */}
            <div className="mt-3 flex flex-col gap-5 rounded-xl bg-brand-mint px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div>
                <p className="font-sans text-xl font-bold tracking-[-0.01em] text-[#0A0A0A]">
                  More than {MAX_STAFF} staff?
                </p>
                <p className="mt-1 font-sans text-sm text-gray-600">Our plans cover teams of up to {MAX_STAFF} staff.</p>
              </div>
              <DemoLink
                className={cn(
                  "shrink-0 self-start rounded-lg bg-[#0A0A0A] px-5 py-3 font-sans text-[15px] font-semibold text-white transition duration-200 hover:bg-primary sm:self-auto",
                  FOCUS_RING,
                )}
              >
                Talk to us
              </DemoLink>
            </div>

            {/* Rules on every plan, stated once */}
            <div className="mt-12">
              <h3 className={cn(EYEBROW, "text-gray-600")}>Applies to every plan</h3>
              <dl className="mt-5 grid gap-x-10 gap-y-6 border-t border-gray-200 pt-6 md:grid-cols-3">
                {EVERY_PLAN_RULES.map((rule) => (
                  <div key={rule.title}>
                    <dt className="font-sans text-sm font-bold text-[#0A0A0A]">{rule.title}</dt>
                    <dd className="mt-1.5 font-sans text-sm leading-relaxed text-gray-600">{rule.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 2. Customer logos */}
        <TrustedLogos className="mx-auto mt-20 max-w-7xl border-y border-gray-100 px-0" />

        {/* Customer quotes from the CMS; renders nothing until one is published. */}
        <Testimonials className="pb-0" />

        {/* 3. Cost estimator: team size in, plan and monthly cost out (content/pricing.ts). */}
        <section id="estimator" aria-labelledby="estimator-heading" className="mt-20 scroll-mt-24 px-3 lg:px-4">
          <div className={cn(PANEL_WIDTH, "relative overflow-hidden rounded-2xl px-6 py-20 sm:px-10 md:py-24 lg:px-14", INK_BAND)}>
            <Backdrop tone="dark" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
              <div>
                <p className={cn(EYEBROW, ON_DARK_ACCENT)}>Cost estimator</p>
                <h2 id="estimator-heading" className={cn(H2, "mt-5 text-white")}>
                  What your team <span className={ON_DARK_ACCENT}>pays.</span>
                </h2>
                <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-white/70">
                  Enter how many people you pay each month to see your plan and a month&apos;s cost, including VAT.
                  Pension and PAYE remittance are included on every plan.
                </p>
              </div>
              <CostEstimator maxSaving={MAX_YEARLY_SAVING} />
            </div>
          </div>
        </section>

        {/* 4. What every plan includes: by kind of work, beside the price promise */}
        <section aria-labelledby="included-heading" className="bg-gray-100 px-6 py-24 md:py-28">
          <div className="mx-auto max-w-7xl">
            <p className={cn(EYEBROW, "text-primary-dark")}>Included</p>
            <h2 id="included-heading" className={cn(H2, "mt-4 max-w-2xl text-ink")}>
              What every plan <span className="text-primary">includes.</span>
            </h2>

            <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]">
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                {INCLUDED.map((group) => (
                  <div key={group.heading} className="grid gap-4 border-b border-gray-200 p-6 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8 sm:p-8">
                    <h3 className="flex items-center gap-2.5 self-start font-sans text-base font-semibold leading-6 text-ink">
                      <CategoryMark accent={group.accent} />
                      {group.heading}
                    </h3>
                    <ul className="space-y-3.5">
                      {group.items.map((item) => (
                        <li key={item.text} className="font-sans text-base leading-6 text-ink">
                          {item.href ? (
                            <Link href={item.href} className={cn("group flex items-start justify-between gap-4 rounded-sm hover:text-primary-dark", FOCUS_RING)}>
                              {item.text}
                              <ArrowRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gray-500 transition-transform group-hover:translate-x-0.5 group-hover:text-primary-dark" />
                            </Link>
                          ) : (
                            item.text
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <p className="flex items-center gap-2.5 px-6 py-4 font-sans text-sm text-gray-700 sm:px-8">
                  <StateDot state="info" />
                  {COMING_SOON}
                </p>
              </div>

              <PricePromise />
            </div>
          </div>
        </section>

        {/* 5. Closing band */}
        <div className="px-3 pb-6 lg:px-4">
          <Cta
            stage="decision"
            tone="dark"
            placement="pricing-end"
            heading="Not sure which plan is right for you?"
            body="Tell us how many people you pay and how, and we'll point you to the right one."
            lead="finance-manager"
            className={PANEL_WIDTH}
          />
        </div>
      </BillingProvider>
    </main>
  );
}
