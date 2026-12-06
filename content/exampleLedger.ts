import { PRODUCT_ACCENT, type Accent } from "./categories";
import type { FeatureSlug } from "./navigation";

/**
 * The running ledger under the platform tabs (components/pages/solutions/WorkflowTabs.tsx)
 * and the status pills beside photos. Text, not images, because the ledger
 * moves as tabs are chosen. The same example month as the standard product
 * screens (content/productScreens.ts); the five payments come to ₦9,800,000.
 */
export type LedgerRow = {
  key: FeatureSlug;
  label: string;
  detail: string;
  amount: string;
  status: string;
  state: "success" | "warning" | "info" | "neutral";
  accent: Accent;
};

const ROWS: Record<FeatureSlug, Omit<LedgerRow, "key" | "accent">> = {
  payroll: { label: "Salaries", detail: "24 staff, one approval", amount: "₦6,126,800", status: "Paid", state: "success" },
  "statutory-compliance": { label: "PAYE and pension", detail: "State IRS and each PFA", amount: "₦1,649,200", status: "Filed", state: "success" },
  "vendor-payments": { label: "Supplier invoice", detail: "INV-0142, matched to delivery", amount: "₦1,178,000", status: "Paid", state: "success" },
  "contractor-payments": { label: "Contractor payout", detail: "CT-0318, after withholding tax", amount: "₦807,500", status: "Scheduled", state: "info" },
  "expense-management": { label: "Expense claim", detail: "Fuel and tolls, client visit", amount: "₦38,500", status: "For review", state: "warning" },
  "asset-management": { label: "Depreciation", detail: "Laptop, month 5 of 36", amount: "₦40,278", status: "Posted", state: "neutral" },
};

/** Ledger rows for these products, in the order given. */
export const ledgerRows = (products: readonly FeatureSlug[]): LedgerRow[] =>
  products.map((product) => ({ key: product, ...ROWS[product], accent: PRODUCT_ACCENT[product] }));

export const PILLS = { paye: "PAYE remitted • ₦612,400", payroll: "Payroll approved • 24 payslips" } as const;
