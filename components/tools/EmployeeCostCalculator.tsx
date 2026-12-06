"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { EVENTS } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";
import { calculateEmployeeCost, EMPLOYER_COST_RULES_2026 } from "@/lib/tax/employee-cost";

import MoneyInput from "./MoneyInput";
import ResultRow, { formatNaira } from "./ResultRow";

const percent = (rate: number) => `${Math.round(rate * 1000) / 10}%`;

/**
 * What an employee costs the business each month. Figures stay in this
 * component's state: nothing is sent, stored or put in the address bar.
 * `followUp` (the email capture) appears only after a result.
 */
export default function EmployeeCostCalculator({ followUp }: { followUp?: ReactNode }) {
  const id = useId();
  const [basic, setBasic] = useState(0);
  const [housing, setHousing] = useState(0);
  const [transport, setTransport] = useState(0);
  const [other, setOther] = useState(0);
  const [itfApplies, setItfApplies] = useState(true);
  const tracked = useRef(false);
  const rules = EMPLOYER_COST_RULES_2026;

  const gross = basic + housing + transport + other;
  const result = gross > 0 ? calculateEmployeeCost({ basic, housing, transport, otherAllowances: other, itfApplies }) : null;
  const hasResult = result !== null;

  // `tool_used` once, with the tool's name only.
  useEffect(() => {
    if (!hasResult || tracked.current) return;
    tracked.current = true;
    track(EVENTS.toolUsed, { tool: "employee-cost-calculator" });
  }, [hasResult]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5 rounded-3xl border border-gray-200 bg-white p-7">
        <MoneyInput label="Monthly basic salary" value={basic} onChange={setBasic} />
        <MoneyInput label="Monthly housing allowance" value={housing} onChange={setHousing} />
        <MoneyInput label="Monthly transport allowance" value={transport} onChange={setTransport} />
        <MoneyInput label="Other monthly allowances" value={other} onChange={setOther} />
        <label htmlFor={`${id}-itf`} className="flex items-start gap-3 font-sans text-sm text-[#111111]">
          <input id={`${id}-itf`} type="checkbox" checked={itfApplies} onChange={(e) => setItfApplies(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#0a8754]" />
          We have five or more staff, or ₦50 million or more in annual turnover (ITF applies)
        </label>
        <p className="font-sans text-xs text-gray-500">Your figures stay on your device and are not saved.</p>
      </div>
      <div aria-live="polite" className="rounded-3xl bg-[#F4EFE4] p-7 font-sans">
        {result ? (
          <>
            <dl className="text-sm">
              <ResultRow label="Gross pay" value={formatNaira(result.monthlyGross)} />
              <ResultRow label={`Employer pension (${percent(rules.employerPensionRate)} of basic, housing and transport)`} value={formatNaira(result.employerPension)} />
              <ResultRow label={`NSITF (${percent(rules.nsitfRate)} of pay)`} value={formatNaira(result.nsitf)} />
              <ResultRow label={`ITF (${percent(rules.itfRate)} of pay)`} value={result.itf ? formatNaira(result.itf) : "Doesn't apply"} />
              <ResultRow label="Cost to the business a month" value={formatNaira(result.monthlyTotal)} strong />
              <ResultRow label="Cost to the business a year" value={formatNaira(result.annualTotal)} strong />
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-gray-600">
              Group life insurance isn&apos;t included: its premium depends on your insurer.
            </p>
            {followUp && <div className="mt-6">{followUp}</div>}
          </>
        ) : (
          <p className="text-sm text-gray-600">Enter a salary to see what the employee costs the business.</p>
        )}
      </div>
    </div>
  );
}
