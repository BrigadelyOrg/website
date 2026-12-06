import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import CalendlyButton from "@/components/CalendlyButton";
import {
  DEEP_GREEN_BG,
  EYEBROW,
  FOCUS_RING,
  H2,
  ON_DARK_ACCENT,
  PANEL_WIDTH,
  TILE_STYLES,
} from "@/components/features/shared";
import { BillingProvider, BillingSwitch, ByBilling } from "@/components/pricing/Billing";
import { TRUSTED_COMPANIES } from "@/content/customers";
import {
  COMING_SOON,
  EVERY_PLAN_RULES,
  INCLUDED,
  MAX_STAFF,
  MAX_YEARLY_SAVING,
  PLAN_ROWS,
  PLANS,
  naira,
  staffRange,
  withYearlySaving,
  workedExample,
  type ByPeriod,
  type Plan,
} from "@/content/pricing";
import { DEFAULT_OG_IMAGE, SIGNUP_URL, SITE_URL, TRIAL_CTA, TRIAL_LABEL } from "@/lib/site";
import { cn } from "@/lib/utils";

const TITLE = "Pricing and Plans";
/** "Starter, Growth and Scale". */
const planNames = PLANS.map((p) => p.name).join(", ").replace(/, ([^,]*)$/, " and $1");
const DESCRIPTION =
  `Brigadely pricing in naira: ${planNames} plans for Nigerian businesses. Flat transfer fees, pension remittance included and a ${TRIAL_LABEL}.`;
const URL = `${SITE_URL}/pricing`;

// Indexed and in the sitemap since 2026-11-27. Setting `openGraph` replaces the
// root layout's, so it lists the share image itself.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    siteName: "Brigadely",
    locale: "en_NG",
    title: `Brigadely ${TITLE}`,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `Brigadely ${TITLE}`,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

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
        "inline-flex justify-center rounded-full font-sans text-sm font-semibold transition duration-200",
        // Both styles have a border, so filled and outlined buttons are the same height.
        featured
          ? "border border-primary bg-primary text-white hover:border-primary-dark hover:bg-primary-dark"
          : "border border-[#111111]/15 bg-white text-[#111111] hover:border-[#111111]/40",
        FOCUS_RING,
        className,
      )}
    >
      Start free trial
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
      className="relative grid gap-3 lg:grid-cols-[minmax(11rem,0.7fr)_repeat(3,minmax(0,1fr))] lg:gap-0 lg:overflow-hidden lg:rounded-[20px] lg:border lg:border-gray-200 lg:bg-white"
    >
      <div aria-hidden="true" className="hidden lg:grid lg:grid-rows-subgrid lg:[grid-row:span_var(--rows)]">
        <div />
        {PLAN_ROWS.map((row) => (
          <div key={row.label} className={cn(rowCell, "flex flex-col justify-center bg-[#FBF9F4] font-sans")}>
            <span className="text-sm font-semibold text-[#111111]">{row.label}</span>
            {row.sub && <span className="mt-0.5 text-xs leading-snug text-gray-500">{row.sub}</span>}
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
      className="grid overflow-hidden rounded-[20px] border border-gray-200 bg-white lg:grid-rows-subgrid lg:rounded-none lg:border-0 lg:border-l lg:[grid-row:span_var(--rows)]"
    >
      <div className="flex flex-col p-6 sm:p-8 lg:p-6 xl:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 id={headingId} className="font-sans text-xl font-black tracking-[-0.02em] text-[#111111]">
            {plan.name}
          </h3>
          <span className="rounded-full bg-[#F4EFE4] px-3 py-1 font-sans text-xs font-semibold text-gray-700">
            {staffRange(plan)}
          </span>
        </div>

        <p className="mt-8 font-sans">
          <span className="text-[2.75rem] font-black leading-none tracking-[-0.04em] text-[#111111] lg:text-[2.125rem] xl:text-[2.5rem]">
            <ByBilling annual={naira(annualFee)} monthly={naira(plan.platformFee)} />
          </span>
          <span className="ml-1.5 text-sm font-medium text-gray-500">/ month</span>
        </p>
        <p className="mt-2 font-sans text-sm text-gray-500">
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

        <p className="mt-6 rounded-xl bg-brand-mint px-4 py-3 font-sans text-sm text-[#111111]">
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
              {row.sub && <span className="block text-xs text-gray-400">{row.sub}</span>}
            </dt>
            <dd
              className={cn(
                "shrink-0 text-right lg:text-center",
                row.amount ? "text-base font-bold text-[#111111]" : "text-sm font-semibold text-gray-700",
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

export default function PricingPage() {
  const example = workedExample();

  return (
    <main>
      <BillingProvider>
        {/*
          1. Hero and plans, on a bone wash that fades to white behind the
          heading (it starts under the fixed header).
        */}
        <section
          aria-labelledby="pricing-heading"
          className="bg-[linear-gradient(180deg,#F4EFE4_0%,#FFFFFF_34rem)] px-6 pt-36 lg:pt-44"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className={cn(EYEBROW, "text-primary-dark")}>Pricing</p>
            <h1
              id="pricing-heading"
              className="mt-6 text-balance font-sans text-[2.5rem] font-black leading-[0.97] tracking-[-0.035em] text-[#111111] sm:text-[3.25rem] xl:text-[3.5rem]"
            >
              Pick the plan that fits your <span className="text-primary">team.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl font-sans text-lg leading-relaxed text-gray-600">
              Brigadely is a financial OS for business. Choose a plan by team size; every fee is listed below.
            </p>
          </div>

          <div className="mt-12 flex justify-center">
            <BillingSwitch maxSaving={MAX_YEARLY_SAVING} className="bg-gray-100" />
          </div>

          <div className="mx-auto mt-10 max-w-6xl">
            <h2 className="sr-only">Plans</h2>
            <PlanGrid />

            {/* Above the largest plan */}
            <div className="mt-3 flex flex-col gap-5 rounded-[20px] bg-brand-mint px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div>
                <p className="font-sans text-xl font-black tracking-[-0.02em] text-[#111111]">
                  More than {MAX_STAFF} staff?
                </p>
                <p className="mt-1 font-sans text-sm text-gray-600">Our plans cover teams of up to {MAX_STAFF} staff.</p>
              </div>
              <CalendlyButton
                className={cn(
                  "shrink-0 cursor-pointer self-start rounded-full bg-[#111111] px-7 py-3.5 font-sans text-sm font-semibold text-white transition duration-200 hover:bg-primary sm:self-auto",
                  FOCUS_RING,
                )}
              >
                Talk to us
              </CalendlyButton>
            </div>

            {/* Rules on every plan, stated once */}
            <div className="mt-12">
              <h3 className={cn(EYEBROW, "text-gray-500")}>Applies to every plan</h3>
              <dl className="mt-5 grid gap-x-10 gap-y-6 border-t border-gray-200 pt-6 md:grid-cols-3">
                {EVERY_PLAN_RULES.map((rule) => (
                  <div key={rule.title}>
                    <dt className="font-sans text-sm font-bold text-[#111111]">{rule.title}</dt>
                    <dd className="mt-1.5 font-sans text-sm leading-relaxed text-gray-600">{rule.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 2. Customer logos */}
        <div className="px-6 pt-20">
          <div className="mx-auto max-w-6xl border-y border-gray-100 py-10">
            <p className="text-center font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
              Trusted by operators across Africa
            </p>
            <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              {TRUSTED_COMPANIES.map((company) => (
                <li key={company.name}>
                  <Image
                    src={company.src}
                    alt={company.alt}
                    width={company.width}
                    height={company.height}
                    sizes="160px"
                    className="h-8 w-auto object-contain opacity-60 grayscale"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. Worked example, as one breakdown */}
        <section aria-labelledby="example-heading" className="mt-20 px-3 lg:px-4">
          <div className={cn(PANEL_WIDTH, "rounded-[28px] px-6 py-20 sm:px-10 md:py-24 lg:px-14", DEEP_GREEN_BG)}>
            <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
              <div>
                <p className={cn(EYEBROW, ON_DARK_ACCENT)}>Worked example</p>
                <h2 id="example-heading" className={cn(H2, "mt-5 text-white")}>
                  What a {example.plan.name} team <span className={ON_DARK_ACCENT}>pays.</span>
                </h2>
                <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-white/70">
                  How the fees add up for one month, billed monthly.
                </p>
              </div>

              <div className="rounded-[24px] bg-white p-6 font-sans sm:p-8">
                <p className="text-base font-semibold leading-snug text-[#111111]">
                  A {example.plan.name} business with {example.employees} employees and {example.logins} team logins
                  pays:
                </p>
                <dl className="mt-5 text-sm">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-gray-600">Platform fee</dt>
                    <dd className="font-semibold text-[#111111]">{naira(example.plan.platformFee)}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-gray-600">
                      {example.employees} employees × {naira(example.plan.perEmployee)}
                    </dt>
                    <dd className="font-semibold text-[#111111]">{naira(example.people)}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-gray-100 py-3">
                    <dt className="font-semibold text-[#111111]">A month</dt>
                    <dd className="font-bold text-[#111111]">{naira(example.monthly)}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-gray-600">
                      Transfer fees to pay {example.employees} salaries ({example.employees} ×{" "}
                      {naira(example.plan.transferOut)})
                    </dt>
                    <dd className="font-semibold text-[#111111]">{naira(example.transfers)}</dd>
                  </div>
                  <div className="mt-2 flex items-end justify-between gap-4 rounded-2xl bg-brand-mint px-4 py-4">
                    <dt className="font-semibold text-[#111111]">
                      Total a month
                      <span className="block text-xs font-normal text-gray-600">before VAT</span>
                    </dt>
                    <dd className="text-3xl font-black tracking-[-0.03em] text-primary">{naira(example.total)}</dd>
                  </div>
                </dl>
                <ul className="mt-6 space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} />
                    Pension and PAYE remittance included
                  </li>
                  <li className="flex items-center gap-2">
                    <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} />
                    {example.logins} team logins, within the {example.plan.loginsIncluded} included
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. What every plan includes, beyond the grid */}
        <section aria-labelledby="included-heading" className="px-6 py-24 md:py-28">
          <div className="mx-auto max-w-6xl">
            <p className={cn(EYEBROW, "text-primary")}>Included</p>
            <h2 id="included-heading" className={cn(H2, "mt-5 max-w-2xl text-[#111111]")}>
              What every plan <span className="text-primary">includes.</span>
            </h2>
            <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {INCLUDED.map(({ text, icon: Icon, href }, i) => (
                <li
                  key={text}
                  className={cn(
                    "relative flex flex-col gap-8 rounded-[20px] bg-[#F4EFE4] p-6",
                    href && "transition hover:bg-[#EFE8DA]",
                  )}
                >
                  <span className={cn("grid h-11 w-11 place-items-center rounded-xl", TILE_STYLES[i % TILE_STYLES.length])}>
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={2.25} />
                  </span>
                  {href ? (
                    // The ::after overlay stretches the link over the whole card.
                    <Link
                      href={href}
                      className="group font-sans text-base font-bold leading-snug text-[#111111] after:absolute after:inset-0 after:rounded-[20px] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary"
                    >
                      {text}{" "}
                      <span aria-hidden="true" className="text-primary transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  ) : (
                    <span className="font-sans text-base font-bold leading-snug text-[#111111]">{text}</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-8 font-sans text-sm text-gray-500">{COMING_SOON}</p>
          </div>
        </section>

        {/* 5. Closing banner */}
        <section aria-labelledby="pricing-cta-heading" className="px-6 pb-24">
          <div className="mx-auto max-w-6xl rounded-3xl bg-[#F4EFE4] px-6 py-16 text-center md:px-16 md:py-20">
            <h2
              id="pricing-cta-heading"
              className="mx-auto max-w-3xl text-balance font-sans text-4xl font-black leading-[0.95] tracking-[-0.03em] text-[#111111] md:text-5xl"
            >
              Not sure which plan is right for <span className="text-primary">you?</span>
            </h2>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link
                href={SIGNUP_URL}
                target="_blank"
                rel="noopener"
                className={cn(
                  "rounded-full bg-primary px-8 py-4 font-sans text-sm font-semibold text-white transition duration-200 hover:bg-primary-dark",
                  FOCUS_RING,
                )}
              >
                {TRIAL_CTA}
              </Link>
              <CalendlyButton
                className={cn(
                  "cursor-pointer rounded-full border border-[#111111]/20 bg-transparent px-8 py-4 font-sans text-sm font-semibold text-[#111111] transition duration-200 hover:border-[#111111]/50",
                  FOCUS_RING,
                )}
              />
            </div>
          </div>
        </section>
      </BillingProvider>
    </main>
  );
}
