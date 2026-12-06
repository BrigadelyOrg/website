/**
 * What an employee costs the business beyond their salary, as pure functions
 * over a rules object. Runs in the visitor's browser only: no network,
 * storage or logging (see lib/tax/no-storage.test.ts).
 *
 * REQUIRES TAX REVIEW: every rate in EMPLOYER_COST_RULES_2026. They are the
 * rates the site already states on /statutory-compliance (Pension Reform Act
 * 2014 minimum employer pension; NSITF; ITF).
 */
export type EmployerCostRules = {
  /** REQUIRES TAX REVIEW. */
  effectiveDate: string;
  reviewedAt: string | null;
  /** Employer pension: at least this share of basic, housing and transport. */
  employerPensionRate: number;
  /** NSITF: this share of total pay. */
  nsitfRate: number;
  /** ITF: this share of total pay, for employers with five or more staff or ₦50 million+ turnover. */
  itfRate: number;
};

export const EMPLOYER_COST_RULES_2026: EmployerCostRules = {
  effectiveDate: "2026-01-01", // REQUIRES TAX REVIEW
  reviewedAt: null,
  employerPensionRate: 0.1, // REQUIRES TAX REVIEW
  nsitfRate: 0.01, // REQUIRES TAX REVIEW
  itfRate: 0.01, // REQUIRES TAX REVIEW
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
