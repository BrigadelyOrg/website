import type { FeatureSlug } from "./navigation";

/**
 * Content pillars for blog articles (Phase G of the SEO brief). An article's
 * pillar picks its related articles and the product page it links to. Pillars
 * without a product (receivables is education only: Brigadely doesn't invoice
 * customers) get an educational call to action instead.
 */
export const PILLARS = [
  { value: "financial-operations", label: "Financial operations", product: null },
  { value: "payroll", label: "Payroll", product: "payroll" },
  { value: "statutory", label: "Statutory compliance", product: "statutory-compliance" },
  { value: "payables", label: "Payables", product: "vendor-payments" },
  { value: "expenses", label: "Expenses", product: "expense-management" },
  { value: "contractors-cross-border", label: "Contractors and cross-border", product: "contractor-payments" },
  { value: "assets", label: "Assets", product: "asset-management" },
  { value: "multi-organisation", label: "Multi-organisation", product: null },
  { value: "receivables-education", label: "Receivables (education only)", product: null },
] as const satisfies readonly { value: string; label: string; product: FeatureSlug | null }[];

export type Pillar = (typeof PILLARS)[number]["value"];

export const pillarProduct = (pillar: string | null | undefined): FeatureSlug | null =>
  PILLARS.find((p) => p.value === pillar)?.product ?? null;
