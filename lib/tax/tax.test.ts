import { describe, expect, it } from "vitest";

import { calculateEmployeeCost } from "./employee-cost";
import { calculatePaye, PAYE_RULES_2026, type PayeRules } from "./ng-paye-2026";

/** Made-up bands that only exercise the arithmetic. NOT the 2026 rules. */
const TEST_RULES: PayeRules = {
  ...PAYE_RULES_2026,
  bands: [
    { upTo: 1_000_000, rate: 0 },
    { upTo: 2_000_000, rate: 0.1 },
    { upTo: Infinity, rate: 0.2 },
  ],
};

describe("PAYE 2026 rules", () => {
  it("match PwC's and KPMG's tables: the bands, rates and rent relief", () => {
    // PwC states the widths (first 800,000, next 2,200,000, ...); KPMG the upper limits. They are the same.
    expect(PAYE_RULES_2026.bands).toEqual([
      { upTo: 800_000, rate: 0 },
      { upTo: 3_000_000, rate: 0.15 },
      { upTo: 12_000_000, rate: 0.18 },
      { upTo: 25_000_000, rate: 0.21 },
      { upTo: 50_000_000, rate: 0.23 },
      { upTo: Infinity, rate: 0.25 },
    ]);
    expect(PAYE_RULES_2026.rentRelief).toEqual({ rate: 0.2, cap: 500_000 });
    expect(PAYE_RULES_2026.effectiveDate).toBe("2026-01-01");
  });

  it("state their sources and the date they were checked", () => {
    expect(PAYE_RULES_2026.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    for (const source of PAYE_RULES_2026.sources) expect(source.url).toMatch(/^https:\/\//);
  });
});

describe("calculatePaye (arithmetic, with made-up test bands)", () => {
  it("taxes each slice at its band's rate", () => {
    const result = calculatePaye({ annualGross: 2_500_000 }, TEST_RULES);
    expect(result.annualTax).toBe(100_000 + 100_000);
    expect(result.monthlyTax).toBeCloseTo(16_666.67, 2);
    expect(result.bands.map((b) => b.taxed)).toEqual([1_000_000, 1_000_000, 500_000]);
  });

  it("deducts pension and caps rent relief", () => {
    const result = calculatePaye({ annualGross: 3_000_000, annualPension: 200_000, annualRent: 5_000_000 }, TEST_RULES);
    expect(result.pensionDeduction).toBe(200_000);
    expect(result.rentRelief).toBe(500_000);
    expect(result.taxableIncome).toBe(2_300_000);
  });

  it("never goes below zero", () => {
    expect(calculatePaye({ annualGross: 100_000, annualRent: 9_000_000 }, TEST_RULES).annualTax).toBe(0);
  });
});

// Worked by hand from the published bands.
describe("PAYE 2026 worked examples", () => {
  it("₦250,000 a month, no deductions: 15% on ₦2,200,000", () => {
    const result = calculatePaye({ annualGross: 3_000_000 });
    expect(result.annualTax).toBe(330_000);
    expect(result.monthlyTax).toBe(27_500);
  });

  it("₦1,000,000 a month, ₦3,000,000 annual rent (relief capped at ₦500,000)", () => {
    const result = calculatePaye({ annualGross: 12_000_000, annualRent: 3_000_000 });
    expect(result.rentRelief).toBe(500_000);
    expect(result.taxableIncome).toBe(11_500_000);
    expect(result.annualTax).toBe(330_000 + 1_530_000);
    expect(result.monthlyTax).toBe(155_000);
  });

  it("₦500,000 a month with 8% employee pension", () => {
    const result = calculatePaye({ annualGross: 6_000_000, annualPension: 480_000 });
    expect(result.taxableIncome).toBe(5_520_000);
    expect(result.annualTax).toBe(783_600);
    expect(result.monthlyTax).toBe(65_300);
  });

  it("₦5,000,000 a month reaches the 25% band", () => {
    expect(calculatePaye({ annualGross: 60_000_000 }).annualTax).toBe(330_000 + 1_620_000 + 2_730_000 + 5_750_000 + 2_500_000);
  });

  it("deducts NHF, NHIS and life assurance alongside pension", () => {
    const result = calculatePaye({ annualGross: 6_000_000, annualPension: 480_000, annualOtherDeductions: 120_000 });
    expect(result.otherDeductions).toBe(120_000);
    expect(result.taxableIncome).toBe(5_400_000);
  });

  it("exempts pay up to the national minimum wage of ₦70,000 a month", () => {
    const result = calculatePaye({ annualGross: 840_000 });
    expect(result.exempt).toBe(true);
    expect(result.annualTax).toBe(0);
    expect(calculatePaye({ annualGross: 840_012 }).annualTax).toBeGreaterThan(0);
  });
});

describe("calculateEmployeeCost", () => {
  it("adds employer pension on basic, housing and transport, and NSITF and ITF on total pay", () => {
    const result = calculateEmployeeCost({ basic: 200_000, housing: 100_000, transport: 50_000, otherAllowances: 50_000, itfApplies: true });
    expect(result).toEqual({ monthlyGross: 400_000, employerPension: 35_000, nsitf: 4_000, itf: 4_000, monthlyTotal: 443_000, annualTotal: 5_316_000 });
  });

  it("leaves out ITF when it doesn't apply, and ignores negative input", () => {
    const result = calculateEmployeeCost({ basic: 100_000, housing: -5, transport: 0, otherAllowances: Number.NaN, itfApplies: false });
    expect(result.itf).toBe(0);
    expect(result.monthlyGross).toBe(100_000);
  });
});
