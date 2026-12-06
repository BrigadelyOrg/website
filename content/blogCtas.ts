import type { FeatureSlug } from "./navigation";
import { PILLARS, pillarProduct } from "./pillars";

/**
 * Which call to action follows an article's introduction (Phase D of the SEO
 * brief): if the article's category (or, failing that, its title) matches a
 * product, a "consideration" CTA for that product page; otherwise an
 * "educational" one pointing to the glossary. An article with a pillar
 * (content/pillars.ts) uses its pillar instead.
 */
const PRODUCT_PATTERNS: readonly { pattern: RegExp; product: FeatureSlug }[] = [
  { pattern: /\b(paye|pension|statutory|compliance|remit|tax)/i, product: "statutory-compliance" },
  { pattern: /\b(payroll|salary|salaries|payslip|wage)/i, product: "payroll" },
  { pattern: /\b(expense|reimburse|spend)/i, product: "expense-management" },
  { pattern: /\b(vendor|supplier|invoice|payable|three-way)/i, product: "vendor-payments" },
  { pattern: /\b(contractor|freelanc|usdc|cross-border)/i, product: "contractor-payments" },
  { pattern: /\b(asset|depreciation)/i, product: "asset-management" },
];

export type IntroCta = { stage: "consideration"; product: FeatureSlug } | { stage: "educational" };

export function introCtaFor(categoryTitle: string | null | undefined, postTitle: string, pillar?: string | null): IntroCta {
  if (pillar && PILLARS.some((p) => p.value === pillar)) {
    const product = pillarProduct(pillar);
    return product ? { stage: "consideration", product } : { stage: "educational" };
  }
  for (const text of [categoryTitle ?? "", postTitle]) {
    const match = PRODUCT_PATTERNS.find(({ pattern }) => pattern.test(text));
    if (match) return { stage: "consideration", product: match.product };
  }
  return { stage: "educational" };
}
