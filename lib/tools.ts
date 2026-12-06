import { EMPLOYER_COST_RULES_2026 } from "./tax/employee-cost";
import { PAYE_RULES_2026 } from "./tax/ng-paye-2026";

/**
 * The tax calculators are hidden (404) until NEXT_PUBLIC_ENABLE_TAX_TOOLS is
 * "true", and kept out of search results and the sitemap until their rules
 * have been reviewed (`reviewedAt` set in lib/tax/*), even with the flag on.
 */
export const TAX_TOOLS_ENABLED = process.env.NEXT_PUBLIC_ENABLE_TAX_TOOLS === "true";

export type Tool = { slug: string; name: string; description: string; reviewedAt: string | null };

export const TOOLS: readonly Tool[] = [
  {
    slug: "paye-calculator",
    name: "PAYE calculator",
    description: "The PAYE on a salary under the 2026 rules, and the take-home pay that's left.",
    reviewedAt: PAYE_RULES_2026.reviewedAt,
  },
  {
    slug: "employee-cost-calculator",
    name: "Employee cost calculator",
    description: "What an employee costs your business: salary plus employer pension, NSITF and ITF.",
    reviewedAt: EMPLOYER_COST_RULES_2026.reviewedAt,
  },
];

/** Indexable and listed in the sitemap: the flag is on and the rules are reviewed. */
export const toolIndexable = (tool: Tool) => TAX_TOOLS_ENABLED && tool.reviewedAt !== null;
