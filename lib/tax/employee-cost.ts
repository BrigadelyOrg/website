/**
 * What an employee costs the business beyond their salary, as pure functions
 * over a rules object. Runs in the visitor's browser only: no network,
 * storage or logging (see lib/tax/no-storage.test.ts).
 *
 * The rates are the ones the site states on /statutory-compliance: the
 * minimum employer pension under the Pension Reform Act 2014, NSITF and ITF,
 * checked against PwC's 2023 Nigerian tax data card and the ITF's own site
 * (`checkedOn`). The ITF applies from five staff or ₦50 million turnover
 * since the 2011 amendment; PwC's card still says 25 staff. A Nigerian tax
 * adviser should still confirm everything and set `reviewedAt`.
 */
export type EmployerCostRules = {
  /** When the rates were last checked against `sources` (ISO date). */
  checkedOn: string;
  reviewedAt: string | null;
  sources: { label: string; url: string | null }[];
  /** Employer pension: at least this share of basic, housing and transport. */
  employerPensionRate: number;
  /** NSITF: this share of total pay. */
  nsitfRate: number;
  /** ITF: this share of total pay, for employers with five or more staff or ₦50 million+ turnover. */
  itfRate: number;
};

export const EMPLOYER_COST_RULES_2026: EmployerCostRules = {
  checkedOn: "2026-12-06",
  reviewedAt: null,
  sources: [
    { label: "PwC Nigeria tax data card 2023: pension and Employee Compensation Scheme (NSITF)", url: "https://www.pwc.com/ng/en/assets/pdf/2023-nigeria-tax-data-card.pdf" },
    { label: "Industrial Training Fund: who contributes, and the rate", url: "https://www.itf.gov.ng/" },
  ],
  employerPensionRate: 0.1,
  nsitfRate: 0.01,
  itfRate: 0.01,
};

export type EmployeeCostInput = {
  /** Monthly amounts, in naira. */
  basic: number;
  housing: number;
  transport: number;
  otherAllowances: number;
  /** The employer has five or more staff, or ₦50 million+ annual turnover (ITF applies). */
  itfApplies: boolean;
};

export type EmployeeCostResult = {
  monthlyGross: number;
  employerPension: number;
  nsitf: number;
  itf: number;
  /** Monthly cost to the employer. */
  monthlyTotal: number;
  annualTotal: number;
};

const round = (value: number) => Math.round(value * 100) / 100;
const nonNegative = (value: number) => (Number.isFinite(value) ? Math.max(0, value) : 0);

export function calculateEmployeeCost(input: EmployeeCostInput, rules: EmployerCostRules = EMPLOYER_COST_RULES_2026): EmployeeCostResult {
  const basic = nonNegative(input.basic);
  const housing = nonNegative(input.housing);
  const transport = nonNegative(input.transport);
  const monthlyGross = basic + housing + transport + nonNegative(input.otherAllowances);
  const employerPension = round((basic + housing + transport) * rules.employerPensionRate);
  const nsitf = round(monthlyGross * rules.nsitfRate);
  const itf = input.itfApplies ? round(monthlyGross * rules.itfRate) : 0;
  const monthlyTotal = round(monthlyGross + employerPension + nsitf + itf);
  return { monthlyGross, employerPension, nsitf, itf, monthlyTotal, annualTotal: round(monthlyTotal * 12) };
}
