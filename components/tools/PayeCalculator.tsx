"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { EVENTS } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";
import { calculatePaye, PAYE_RULES_2026, rulesComplete } from "@/lib/tax/ng-paye-2026";

import MoneyInput from "./MoneyInput";
import ResultRow, { formatNaira } from "./ResultRow";

/**
 * The PAYE calculator. Figures stay in this component's state: nothing is
 * sent, stored or put in the address bar. Until the 2026 band thresholds are
 * confirmed (lib/tax/ng-paye-2026.ts), it explains that instead of showing a
 * figure. `followUp` (the email capture) appears only after a result.
 */
export default function PayeCalculator({ followUp }: { followUp?: ReactNode }) {
  const [monthly, setMonthly] = useState(0);
  const [pension, setPension] = useState(0);
  const [rent, setRent] = useState(0);
  const tracked = useRef(false);
  const ready = rulesComplete(PAYE_RULES_2026);
  const result = ready && monthly > 0 ? calculatePaye({ annualGross: monthly * 12, annualPension: pension * 12, annualRent: rent }) : null;
  const hasResult = result !== null;

  // `tool_used` once, with the tool's name only.
  useEffect(() => {
    if (!hasResult || tracked.current) return;
    tracked.current = true;
    track(EVENTS.toolUsed, { tool: "paye-calculator" });
  }, [hasResult]);

  if (!ready) {
    return (
      <div role="status" className="rounded-3xl border border-dashed border-amber-400 bg-amber-50 p-8 font-sans">
        <p className="text-lg font-bold text-amber-900">This calculator is waiting for tax review.</p>
        <p className="mt-2 text-[15px] leading-relaxed text-amber-900">
          The thresholds between the 2026 tax bands haven&apos;t been confirmed yet, so it doesn&apos;t show a figure.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5 rounded-3xl border border-gray-200 bg-white p-7">
        <MoneyInput label="Monthly gross pay" hint="Salary and allowances, before any deductions." value={monthly} onChange={setMonthly} />
        <MoneyInput label="Monthly pension contribution" hint="The employee's own contribution (usually at least 8%)." value={pension} onChange={setPension} />
        <MoneyInput label="Annual rent" hint="Rent paid on the employee's home in the year, if any." value={rent} onChange={setRent} />
        <p className="font-sans text-xs text-gray-500">Your figures stay on your device and are not saved.</p>
      </div>
      <div aria-live="polite" className="rounded-3xl bg-[#F4EFE4] p-7 font-sans">
        {result ? (
          <>
            <dl className="text-sm">
              <ResultRow label="Annual gross pay" value={formatNaira(result.annualGross)} />
              <ResultRow label="Less pension contribution" value={formatNaira(result.pensionDeduction)} />
              <ResultRow label="Less rent relief" value={formatNaira(result.rentRelief)} />
              <ResultRow label="Taxable income" value={formatNaira(result.taxableIncome)} strong />
              {result.bands.map((band) => (
                <ResultRow key={band.from} label={`${Math.round(band.rate * 100)}% on ${formatNaira(band.taxed)}`} value={formatNaira(band.tax)} />
              ))}
              <ResultRow label="PAYE for the year" value={formatNaira(result.annualTax)} strong />
              <ResultRow label="PAYE a month" value={formatNaira(result.monthlyTax)} strong />
              <ResultRow label="Take-home pay a month" value={formatNaira(monthly - pension - result.monthlyTax)} strong />
            </dl>
            {followUp && <div className="mt-6">{followUp}</div>}
          </>
        ) : (
          <p className="text-sm text-gray-600">Enter a monthly gross pay to see the PAYE.</p>
        )}
      </div>
    </div>
  );
}
