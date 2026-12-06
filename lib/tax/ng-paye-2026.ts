/**
 * Nigerian PAYE (personal income tax on employment income) under the 2026
 * rules, as pure functions over a rules object. Runs in the visitor's browser
 * only: no network, storage or logging (see lib/tax/no-storage.test.ts).
 *
 * REQUIRES TAX REVIEW: every value in PAYE_RULES_2026. Selim's notes (from PwC
 * and DLA Piper summaries, not the Act's text) say: 0% on the first ₦800,000,
 * then 15%, 18%, 21%, 23% and 25%, with rent relief of 20% of annual rent
 * capped at ₦500,000. The thresholds between the bands are TODO(selim): they
 * are left empty rather than guessed, and the calculator refuses to produce a
 * figure until a tax reviewer has filled them in and set `reviewedAt`.
 */

export type TaxBand = {
  /** Upper limit of the band in annual taxable income, or null where not yet confirmed. The last band has no limit (Infinity). */
  upTo: number | null;
  rate: number;
};

export type PayeRules = {
  name: string;
  /** REQUIRES TAX REVIEW. */
  effectiveDate: string;
  /** Set (ISO date) once a tax reviewer has checked every value; null until then. */
  reviewedAt: string | null;
  /** REQUIRES TAX REVIEW: links to the Act and official guidance. */
  sources: { label: string; url: string | null }[];
  bands: TaxBand[];
  /** REQUIRES TAX REVIEW: rent relief as a share of annual rent paid, with a cap. */
  rentRelief: { rate: number; cap: number };
  /** REQUIRES TAX REVIEW: the employee's pension contribution is deducted before tax. */
  pensionDeductible: boolean;
};

export const PAYE_RULES_2026: PayeRules = {
  name: "Nigeria Tax Act 2025: personal income tax on employment income",
  effectiveDate: "2026-01-01", // REQUIRES TAX REVIEW
  reviewedAt: null,
  sources: [
    { label: "Nigeria Tax Act 2025 (official text)", url: null }, // TODO(selim): link to the Act
    { label: "PwC summary used for Selim's notes", url: null }, // TODO(selim): exact URL
    { label: "DLA Piper summary used for Selim's notes", url: null }, // TODO(selim): exact URL
  ],
  bands: [
    { upTo: 800_000, rate: 0 }, // REQUIRES TAX REVIEW (Selim's notes)
    { upTo: null, rate: 0.15 }, // TODO(selim): upper threshold of the 15% band
    { upTo: null, rate: 0.18 }, // TODO(selim)
    { upTo: null, rate: 0.21 }, // TODO(selim)
    { upTo: null, rate: 0.23 }, // TODO(selim)
    { upTo: Infinity, rate: 0.25 }, // REQUIRES TAX REVIEW
  ],
  rentRelief: { rate: 0.2, cap: 500_000 }, // REQUIRES TAX REVIEW (Selim's notes)
  pensionDeductible: true, // REQUIRES TAX REVIEW
};

/** True when every band has a confirmed upper limit (the calculator can run). */
export function rulesComplete(rules: PayeRules = PAYE_RULES_2026): boolean {
  return rules.bands.every((band) => band.upTo !== null) && rules.bands.at(-1)?.upTo === Infinity;
}

export class RulesIncompleteError extends Error {
  constructor() {
    super("The PAYE band thresholds have not been confirmed by a tax reviewer yet.");
  }
}

export type PayeInput = {
  /** Annual gross employment income, in naira. */
  annualGross: number;
  /** The employee's own pension contribution for the year, in naira. */
  annualPension?: number;
  /** Annual rent paid on the employee's home, in naira. */
  annualRent?: number;
};

export type PayeResult = {
  annualGross: number;
  pensionDeduction: number;
  rentRelief: number;
  taxableIncome: number;
  bands: { from: number; to: number; rate: number; taxed: number; tax: number }[];
  annualTax: number;
  monthlyTax: number;
  /** Tax as a share of gross income. */
  effectiveRate: number;
};

const naira = (value: number) => Math.round(value * 100) / 100;

/** Annual and monthly PAYE for one employee. Throws RulesIncompleteError until the bands are confirmed. */
export function calculatePaye(input: PayeInput, rules: PayeRules = PAYE_RULES_2026): PayeResult {
  if (!rulesComplete(rules)) throw new RulesIncompleteError();
  const gross = Math.max(0, input.annualGross);
  const pensionDeduction = rules.pensionDeductible ? Math.min(Math.max(0, input.annualPension ?? 0), gross) : 0;
  const rentRelief = Math.min(Math.max(0, input.annualRent ?? 0) * rules.rentRelief.rate, rules.rentRelief.cap);
  const taxableIncome = Math.max(0, gross - pensionDeduction - rentRelief);

  const bands: PayeResult["bands"] = [];
  let from = 0;
  for (const band of rules.bands) {
    const to = band.upTo as number;
    const taxed = Math.max(0, Math.min(taxableIncome, to) - from);
    bands.push({ from, to, rate: band.rate, taxed, tax: naira(taxed * band.rate) });
    if (taxableIncome <= to) break;
    from = to;
  }
  const annualTax = naira(bands.reduce((sum, b) => sum + b.tax, 0));
  return {
    annualGross: gross,
    pensionDeduction,
    rentRelief,
    taxableIncome,
    bands,
    annualTax,
    monthlyTax: naira(annualTax / 12),
    effectiveRate: gross > 0 ? annualTax / gross : 0,
  };
}
