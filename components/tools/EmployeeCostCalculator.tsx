"use client";

import { useId, useRef, useState } from "react";

import { EVENTS } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";
import { calculateEmployeeCost, EMPLOYER_COST_RULES_2026 } from "@/lib/tax/employee-cost";

import MoneyInput from "./MoneyInput";
import ResultPanel from "./ResultPanel";
import { formatNaira } from "./ResultRow";

const percent = (rate: number) => `${Math.round(rate * 1000) / 10}%`;

/** Shown until the visitor types: ₦400,000 a month in pay. */
const EXAMPLE = { basic: 200_000, housing: 100_000, transport: 50_000, other: 50_000 };

/**
 * What an employee costs the business each month. It opens with a worked
 * example, then follows the visitor's figures, which stay in this component's
 * state: nothing is sent, stored or put in the address bar.
 */
export default function EmployeeCostCalculator() {
  const id = useId();
  const [figures, setFigures] = useState(EXAMPLE);
  const [itfApplies, setItfApplies] = useState(true);
  const [edited, setEdited] = useState(false);
  const tracked = useRef(false);
  const rules = EMPLOYER_COST_RULES_2026;

  const touch = () => {
    setEdited(true);
    // `tool_used` once, with the tool's name only.
    if (!tracked.current) {
      tracked.current = true;
      track(EVENTS.toolUsed, { tool: "employee-cost-calculator" });
    }
  };
  const change = (field: keyof typeof EXAMPLE, value: number) => {
    setFigures((current) => ({ ...current, [field]: value }));
    touch();
  };

  const result = calculateEmployeeCost({
    basic: figures.basic,
    housing: figures.housing,
    transport: figures.transport,
    otherAllowances: figures.other,
    itfApplies,
  });

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 sm:p-8 lg:sticky lg:top-24 lg:self-start">
        <MoneyInput label="Basic salary a month" value={figures.basic} onChange={(value) => change("basic", value)} />
        <div className="grid gap-6 sm:grid-cols-2">
          <MoneyInput label="Housing" value={figures.housing} onChange={(value) => change("housing", value)} />
          <MoneyInput label="Transport" value={figures.transport} onChange={(value) => change("transport", value)} />
        </div>
        <MoneyInput label="Other allowances a month" value={figures.other} onChange={(value) => change("other", value)} />
        <label htmlFor={`${id}-itf`} className="flex items-start gap-3 rounded-lg border border-gray-200 p-4 font-sans text-[15px] leading-6 text-ink">
          <input
            id={`${id}-itf`}
            type="checkbox"
            checked={itfApplies}
            onChange={(event) => {
              setItfApplies(event.target.checked);
              touch();
            }}
            className="mt-1 h-4 w-4 accent-primary"
          />
          We have five or more staff, or ₦50 million or more in annual turnover, so ITF applies
        </label>
        <p className="border-t border-gray-200 pt-5 font-sans text-sm text-gray-600">
          {edited ? "Your figures stay on your device and are not saved." : "Showing an example. Type your own figures; they stay on your device."}
        </p>
      </div>

      <div className="flex flex-col gap-5">
      <ResultPanel
        label="Cost to your business a month"
        value={result.monthlyTotal}
        note={`${formatNaira(result.annualTotal)} a year, before group life insurance, whose premium depends on your insurer.`}
        segments={[
          { label: "Gross pay", value: result.monthlyGross, fill: "bg-josh" },
          { label: `Employer pension (${percent(rules.employerPensionRate)} of basic, housing and transport)`, value: result.employerPension, fill: "bg-kim-light" },
          { label: `NSITF (${percent(rules.nsitfRate)} of pay)`, value: result.nsitf, fill: "bg-bud" },
          { label: itfApplies ? `ITF (${percent(rules.itfRate)} of pay)` : "ITF (doesn't apply)", value: result.itf, fill: "bg-bud-light" },
        ]}
      />
      </div>
    </div>
  );
}
