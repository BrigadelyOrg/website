import type { FeatureSlug } from "./navigation";

/**
 * The accent that marks each kind of work across the site (Brand Identity
 * 2026): Josh for payroll and money going out to staff, Kimbarley for
 * compliance and records, Bud for contractors and suppliers. Always shown
 * with the category's name, never colour alone.
 */
export type Accent = "josh" | "kim" | "bud";

export const PRODUCT_ACCENT: Record<FeatureSlug, Accent> = {
  payroll: "josh",
  "expense-management": "josh",
  "statutory-compliance": "kim",
  "asset-management": "kim",
  "contractor-payments": "bud",
  "vendor-payments": "bud",
};

/** Tailwind classes for each accent (written out so Tailwind finds them). */
export const ACCENT_STYLES: Record<Accent, { fill: string; soft: string; border: string; line: string }> = {
  josh: { fill: "bg-josh", soft: "bg-josh/20", border: "border-josh", line: "bg-josh" },
  kim: { fill: "bg-kim", soft: "bg-kim/15", border: "border-kim", line: "bg-kim-light" },
  bud: { fill: "bg-bud", soft: "bg-bud/25", border: "border-bud", line: "bg-bud" },
};
