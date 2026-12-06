"use client";

import { useRef, useState } from "react";

import { EVENTS } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";
import { calculatePaye, PAYE_RULES_2026 } from "@/lib/tax/ng-paye-2026";

import MoneyInput from "./MoneyInput";
import ResultPanel from "./ResultPanel";
import ResultRow, { formatNaira } from "./ResultRow";

/** Shown until the visitor types: ₦500,000 a month, 8% pension, ₦1,200,000 annual rent. */
const EXAMPLE = { monthly: 500_000, pension: 40_000, other: 0, rent: 1_200_000 };

/**
 * The PAYE calculator. It opens with a worked example, then follows the
 * visitor's figures, which stay in this component's state: nothing is sent,
 * stored or put in the address bar.
 */
export default function PayeCalculator() {
  const [figures, setFigures] = useState(EXAMPLE);
  const [edited, setEdited] = useState(false);
  const tracked = useRef(false);

  const change = (field: keyof typeof EXAMPLE, value: number) => {
    setFigures((current) => ({ ...current, [field]: value }));
    setEdited(true);
    // `tool_used` once, with the tool's name only.
    if (!tracked.current) {
      tracked.current = true;
      track(EVENTS.toolUsed, { tool: "paye-calculator" });
    }
  };

  const { monthly, pension, other, rent } = figures;
  const result = calculatePaye({ annualGross: monthly * 12, annualPension: pension * 12, annualOtherDeductions: other * 12, annualRent: rent });
  const takeHome = monthly - pension - other - result.monthlyTax;
  const eightPercent = Math.round(monthly * 0.08);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 sm:p-8 lg:sticky lg:top-24 lg:self-start">
        <MoneyInput label="Gross pay a month" hint="Salary and allowances, before any deductions." value={monthly} onChange={(value) => change("monthly", value)} />
        <MoneyInput
          label="Pension a month"
          hint="The employee's own contribution, usually at least 8% of basic, housing and transport."
          value={pension}
          onChange={(value) => change("pension", value)}
          action={
            <button
              type="button"
              onClick={() => change("pension", eightPercent)}
              className="rounded-sm font-sans text-sm font-semibold text-primary-dark hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Use 8% of gross
            </button>
          }
        />
        <MoneyInput label="Other deductions a month" hint="NHF, health insurance (NHIS) and life assurance premiums, if any." value={other} onChange={(value) => change("other", value)} />
        <MoneyInput label="Rent a year" hint={`Rent relief is ${PAYE_RULES_2026.rentRelief.rate * 100}% of it, up to ${formatNaira(PAYE_RULES_2026.rentRelief.cap)}.`} value={rent} onChange={(value) => change("rent", value)} />
        <p className="border-t border-gray-200 pt-5 font-sans text-sm text-gray-600">
          {edited ? "Your figures stay on your device and are not saved." : "Showing an example. Type your own figures; they stay on your device."}
        </p>
      </div>

      <div className="flex flex-col gap-5">
        <ResultPanel
          label="Take-home pay a month"
          value={takeHome}
          note={
            result.exempt
              ? "No PAYE: pay at or below the national minimum wage is exempt."
              : `PAYE is ${formatNaira(result.monthlyTax)} a month, ${(result.effectiveRate * 100).toFixed(1)}% of gross pay.`
          }
          segments={[
            { label: "Take-home pay", value: Math.max(0, takeHome), fill: "bg-brand-500" },
            { label: "PAYE", value: result.monthlyTax, fill: "bg-kim-light" },
            { label: "Pension and other deductions", value: pension + other, fill: "bg-josh" },
          ]}
        />

        <details className="group rounded-xl border border-gray-200 bg-white font-sans" open>
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-6 py-4 text-[15px] font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-8 [&::-webkit-details-marker]:hidden">
            The working, for a year
            <span aria-hidden="true" className="text-gray-500 transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <dl className="divide-y divide-gray-100 border-t border-gray-200 px-6 py-2 text-[15px] sm:px-8">
            <ResultRow label="Gross pay" value={formatNaira(result.annualGross)} />
            <ResultRow label="Less pension and other deductions" value={formatNaira(result.pensionDeduction + result.otherDeductions)} />
            <ResultRow label="Less rent relief" value={formatNaira(result.rentRelief)} />
            <ResultRow label="Taxable income" value={formatNaira(result.taxableIncome)} strong />
            {result.bands
              .filter((band) => band.taxed > 0)
              .map((band) => (
                <ResultRow key={band.from} label={`${Math.round(band.rate * 100)}% on ${formatNaira(band.taxed)}`} value={formatNaira(band.tax)} />
              ))}
            <ResultRow label="PAYE for the year" value={formatNaira(result.annualTax)} strong />
          </dl>
        </details>
      </div>
    </div>
  );
}
