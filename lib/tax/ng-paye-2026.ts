/**
 * Nigerian PAYE (personal income tax on employment income) under the 2026
 * rules, as pure functions over a rules object. Runs in the visitor's browser
 * only: no network, storage or logging (see lib/tax/no-storage.test.ts).
 *
 * The values come from PwC's Worldwide Tax Summaries (pages last reviewed
 * 29 May 2026) and KPMG's flash alert on the Act, which give the same bands,
 * rates, rent relief and start date (`checkedOn`). They are summaries of the
 * Act, not its text: a Nigerian tax adviser should still confirm them and set
 * `reviewedAt`.
 */

export type TaxBand = {
  /** Upper limit of the band in annual taxable income. The last band has no limit (Infinity). */
  upTo: number;
  rate: number;
};

export type PayeRules = {
  name: string;
  effectiveDate: string;
  /** When the values were last checked against `sources` (ISO date). */
  checkedOn: string;
  /** Set (ISO date) once a Nigerian tax adviser has reviewed every value; null until then. */
  reviewedAt: string | null;
  sources: { label: string; url: string | null }[];
  bands: TaxBand[];
  /** Rent relief: this share of the annual rent paid, up to a cap. */
  rentRelief: { rate: number; cap: number };
  /** Employees paid no more than this a month (the national minimum wage) pay no PAYE. */
  minimumWageMonthly: number;
};

export const PAYE_RULES_2026: PayeRules = {
  name: "Nigeria Tax Act 2025: personal income tax on employment income",
  effectiveDate: "2026-01-01",
  checkedOn: "2026-12-06",
  reviewedAt: null,
  sources: [
    { label: "PwC Worldwide Tax Summaries: Nigeria, taxes on personal income", url: "https://taxsummaries.pwc.com/nigeria/individual/taxes-on-personal-income" },
    { label: "PwC Worldwide Tax Summaries: Nigeria, deductions", url: "https://taxsummaries.pwc.com/nigeria/individual/deductions" },
    { label: "KPMG Flash Alert 2025-168: Nigeria Tax Act", url: "https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2025/09/fa25-168.pdf.coredownload.inline.pdf" },
  ],
  bands: [
    { upTo: 800_000, rate: 0 },
    { upTo: 3_000_000, rate: 0.15 },
    { upTo: 12_000_000, rate: 0.18 },
    { upTo: 25_000_000, rate: 0.21 },
    { upTo: 50_000_000, rate: 0.23 },
    { upTo: Infinity, rate: 0.25 },
  ],
  rentRelief: { rate: 0.2, cap: 500_000 },
  minimumWageMonthly: 70_000,
};

export type PayeInput = {
  /** Annual gross employment income, in naira. */
  annualGross: number;
  /** The employee's own pension contribution for the year, in naira. */
  annualPension?: number;
  /** Other deductible contributions for the year: NHF, NHIS and life assurance premiums, in naira. */
  annualOtherDeductions?: number;
  /** Annual rent paid on the employee's home, in naira. */
  annualRent?: number;
};

export type PayeResult = {
  annualGross: number;
  pensionDeduction: number;
  otherDeductions: number;
  rentRelief: number;
  /** Paid no more than the minimum wage, so exempt from PAYE. */
  exempt: boolean;
  taxableIncome: number;
  bands: { from: number; to: number; rate: number; taxed: number; tax: number }[];
  annualTax: number;
  monthlyTax: number;
  /** Tax as a share of gross income. */
  effectiveRate: number;
};

const naira = (value: number) => Math.round(value * 100) / 100;

/** Annual and monthly PAYE for one employee. */
export function calculatePaye(input: PayeInput, rules: PayeRules = PAYE_RULES_2026): PayeResult {
  const gross = Math.max(0, input.annualGross);
  const pensionDeduction = Math.min(Math.max(0, input.annualPension ?? 0), gross);
  const otherDeductions = Math.min(Math.max(0, input.annualOtherDeductions ?? 0), gross - pensionDeduction);
  const rentRelief = Math.min(Math.max(0, input.annualRent ?? 0) * rules.rentRelief.rate, rules.rentRelief.cap);
  const taxableIncome = Math.max(0, gross - pensionDeduction - otherDeductions - rentRelief);
  const exempt = gross <= rules.minimumWageMonthly * 12;

  const bands: PayeResult["bands"] = [];
  let from = 0;
  for (const band of exempt ? [] : rules.bands) {
    const to = band.upTo;
    const taxed = Math.max(0, Math.min(taxableIncome, to) - from);
    bands.push({ from, to, rate: band.rate, taxed, tax: naira(taxed * band.rate) });
    if (taxableIncome <= to) break;
    from = to;
  }
  const annualTax = naira(bands.reduce((sum, b) => sum + b.tax, 0));
  return {
    annualGross: gross,
    pensionDeduction,
    otherDeductions,
    rentRelief,
    exempt,
    taxableIncome,
    bands,
    annualTax,
    monthlyTax: naira(annualTax / 12),
    effectiveRate: gross > 0 ? annualTax / gross : 0,
  };
}
