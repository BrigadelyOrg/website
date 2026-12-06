"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export type BillingPeriod = "annual" | "monthly";

const BillingContext = createContext<{ period: BillingPeriod; setPeriod: (period: BillingPeriod) => void }>({
  period: "annual",
  setPeriod: () => {},
});

/**
 * Holds the pricing page's billing period, so every switch and price on the
 * page agree. It opens on annual billing, on the server as in the browser.
 */
export function BillingProvider({ children }: { children: ReactNode }) {
  const [period, setPeriod] = useState<BillingPeriod>("annual");
  return <BillingContext.Provider value={{ period, setPeriod }}>{children}</BillingContext.Provider>;
}

/** The selected billing period (for components that compute with it, like the estimator). */
export function useBilling(): BillingPeriod {
  return useContext(BillingContext).period;
}

/** Shows `annual` or `monthly`, whichever billing period is selected. */
export function ByBilling({ annual, monthly }: { annual: ReactNode; monthly: ReactNode }) {
  const { period } = useContext(BillingContext);
  return <>{period === "annual" ? annual : monthly}</>;
}

/**
 * The Annual / Monthly switch: two toggle buttons (`aria-pressed`) in a
 * labelled group. Every switch on the page changes the same setting.
 */
export function BillingSwitch({ maxSaving, className }: { maxSaving: number; className?: string }) {
  const { period, setPeriod } = useContext(BillingContext);
  const options: { value: BillingPeriod; label: string }[] = [
    { value: "annual", label: `Annual - save up to ${maxSaving}%` },
    { value: "monthly", label: "Monthly" },
  ];

  return (
    <div role="group" aria-label="Billing period" className={cn("inline-flex rounded-full p-1", className)}>
      {options.map((option) => {
        const selected = period === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => setPeriod(option.value)}
            className={cn(
              "rounded-full px-4 py-2 font-sans text-sm font-medium transition-colors duration-200 motion-reduce:transition-none",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              selected ? "bg-[#111111] text-white" : "text-gray-600 hover:text-[#111111]",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
