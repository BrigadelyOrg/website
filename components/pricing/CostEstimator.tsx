"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";

import { EVENTS } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";
import { estimateMonthlyCost, MAX_STAFF, naira, VAT_LABEL } from "@/content/pricing";
import { SIGNUP_URL, TRIAL_CTA } from "@/lib/site";

import { BillingSwitch, useBilling } from "./Billing";

/** Opens on the old worked example: a Growth team of 40. */
const START = 40;

/**
 * The /pricing cost estimator (Phase E of the SEO brief): team size in, plan
 * and monthly cost out, from estimateMonthlyCost() in content/pricing.ts.
 * Follows the page's Annual / Monthly switch. Sends `tool_used` once, with the
 * tool's name only (never the numbers).
 */
export default function CostEstimator({ maxSaving }: { maxSaving: number }) {
  const id = useId();
  const billing = useBilling();
  const [input, setInput] = useState(String(START));
  const tracked = useRef(false);

  const employees = Number.parseInt(input, 10);
  const valid = Number.isInteger(employees) && employees >= 1 && employees <= 100_000;
  const estimate = valid ? estimateMonthlyCost({ employees, billing }) : null;

  const onChange = (value: string) => {
    setInput(value.replace(/[^0-9]/g, "").slice(0, 6));
    if (!tracked.current) {
      tracked.current = true;
      track(EVENTS.toolUsed, { tool: "pricing-estimator" });
    }
  };

  return (
    <div className="rounded-[24px] bg-white p-6 font-sans sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <label htmlFor={`${id}-staff`} className="block text-sm font-semibold text-[#111111]">
            Employees you pay each month
          </label>
          <input
            id={`${id}-staff`}
            inputMode="numeric"
            value={input}
            onChange={(event) => onChange(event.target.value)}
            aria-describedby={`${id}-note`}
            className="mt-2 w-32 rounded-xl border border-gray-300 px-4 py-3 text-lg font-bold text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </div>
        <BillingSwitch maxSaving={maxSaving} className="bg-[#F4EFE4]" />
      </div>

      <div aria-live="polite" className="mt-6">
        {!estimate && <p className="text-sm text-gray-600">Enter the number of employees you pay.</p>}

        {estimate?.kind === "talk-to-us" && (
          <div className="rounded-2xl bg-brand-mint px-5 py-5">
            <p className="text-base font-semibold text-[#111111]">More than {MAX_STAFF} staff? Let&apos;s talk.</p>
            <p className="mt-1 text-sm text-gray-700">We&apos;ll put together pricing for your team.</p>
            <Link href="/book-a-demo" className="mt-4 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark">
              Talk to us
            </Link>
          </div>
        )}

        {estimate?.kind === "plan" && (
          <>
            <p className="text-base font-semibold leading-snug text-[#111111]">
              You&apos;d be on <span className="text-primary-dark">{estimate.plan.name}</span>
              {billing === "annual" ? ", billed annually:" : ", billed monthly:"}
            </p>
            <dl className="mt-4 text-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-gray-600">Platform fee{billing === "annual" ? " (monthly equivalent)" : ""}</dt>
                <dd className="font-semibold text-[#111111]">{naira(estimate.platformFee)}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-gray-600">
                  {estimate.employees} employees × {naira(estimate.plan.perEmployee)}
                </dt>
                <dd className="font-semibold text-[#111111]">{naira(estimate.perEmployeeTotal)}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-gray-600">
                  Paying {estimate.employees} salaries ({estimate.employees} × {naira(estimate.plan.transferOut)})
                </dt>
                <dd className="font-semibold text-[#111111]">{naira(estimate.salaryTransfers)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-gray-100 py-2.5">
                <dt className="text-gray-600">VAT ({VAT_LABEL})</dt>
                <dd className="font-semibold text-[#111111]">{naira(estimate.vat)}</dd>
              </div>
              <div className="mt-2 flex items-end justify-between gap-4 rounded-2xl bg-brand-mint px-4 py-4">
                <dt className="font-semibold text-[#111111]">
                  Total a month
                  <span className="block text-xs font-normal text-gray-600">including VAT</span>
                </dt>
                <dd className="text-3xl font-black tracking-[-0.03em] text-primary-dark">{naira(estimate.total)}</dd>
              </div>
            </dl>
            <Link
              href={SIGNUP_URL}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white hover:bg-primary-dark"
            >
              {TRIAL_CTA}
            </Link>
          </>
        )}
        <p id={`${id}-note`} className="mt-4 text-xs leading-relaxed text-gray-600">
          An estimate for one payroll run a month. Extra team logins and other transfers (suppliers, payments in) are
          charged as you use them.
        </p>
      </div>
    </div>
  );
}
