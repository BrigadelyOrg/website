import { EMPLOYER_COST_RULES_2026 } from "./tax/employee-cost";
import { PAYE_RULES_2026 } from "./tax/ng-paye-2026";

/**
 * The tax calculators are live: their rules are sourced and dated
 * (lib/tax/*, `checkedOn`). Set NEXT_PUBLIC_ENABLE_TAX_TOOLS to "false" to
 * hide them all (404, and out of the menus and the sitemap), e.g. while a
 * change in the rules is being checked.
 */
export const TAX_TOOLS_ENABLED = process.env.NEXT_PUBLIC_ENABLE_TAX_TOOLS !== "false";

export type Tool = { slug: string; name: string; description: string; checkedOn: string };

export const TOOLS: readonly Tool[] = [
  {
    slug: "paye-calculator",
    name: "PAYE calculator",
    description: "The PAYE on a salary under the 2026 rules, with pension, NHF and rent relief, and the take-home pay that's left.",
    checkedOn: PAYE_RULES_2026.checkedOn,
  },
  {
    slug: "employee-cost-calculator",
    name: "Employee cost calculator",
    description: "What an employee costs your business: salary plus employer pension, NSITF and ITF.",
    checkedOn: EMPLOYER_COST_RULES_2026.checkedOn,
  },
];

/** Indexable and listed in the sitemap: the tools are on and the rules are dated. */
export const toolIndexable = (tool: Tool) => TAX_TOOLS_ENABLED && Boolean(tool.checkedOn);
