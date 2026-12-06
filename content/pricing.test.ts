import { describe, expect, it } from "vitest";

import { estimateMonthlyCost, MAX_STAFF, PLANS, planForTeam, staffRange, VAT_RATE, withYearlySaving } from "./pricing";

describe("plans", () => {
  it("cover 1 to 200 staff with no gaps or overlaps", () => {
    expect(PLANS[0].minStaff).toBe(1);
    for (let i = 1; i < PLANS.length; i++) expect(PLANS[i].minStaff).toBe(PLANS[i - 1].maxStaff + 1);
    expect(MAX_STAFF).toBe(200);
  });

  it("match the published prices", () => {
    const byName = Object.fromEntries(PLANS.map((p) => [p.name, p]));
    expect(staffRange(byName.Starter)).toBe("1 to 20 staff");
    // Monthly billing.
    expect(PLANS.map((p) => p.platformFee)).toEqual([20_000, 27_000, 45_000]);
    expect(PLANS.map((p) => p.perEmployee)).toEqual([2_800, 2_500, 2_000]);
    // Annual billing, per month and per year (the truth table's figures).
    expect(PLANS.map((p) => withYearlySaving(p.platformFee, p))).toEqual([19_000, 25_110, 40_500]);
    expect(PLANS.map((p) => withYearlySaving(p.platformFee, p) * 12)).toEqual([228_000, 301_320, 486_000]);
    expect(VAT_RATE).toBe(0.075);
  });
});

describe("planForTeam", () => {
  it.each([
    [1, "Starter"],
    [20, "Starter"],
    [21, "Growth"],
    [60, "Growth"],
    [61, "Scale"],
    [200, "Scale"],
  ])("puts %i staff on %s", (employees, name) => {
    expect(planForTeam(employees)?.name).toBe(name);
  });

  it("has no plan above 200 staff", () => {
    expect(planForTeam(201)).toBeNull();
  });
});

describe("estimateMonthlyCost", () => {
  it("adds the platform fee, per-employee fees, salary transfers and VAT (monthly billing)", () => {
    expect(estimateMonthlyCost({ employees: 10, billing: "monthly" })).toMatchObject({
      kind: "plan",
      platformFee: 20_000,
      perEmployeeTotal: 28_000,
      salaryTransfers: 700,
      subtotal: 48_700,
      vat: 3_653,
      total: 52_353,
    });
  });

  it("takes the yearly saving off the platform fee only (annual billing)", () => {
    expect(estimateMonthlyCost({ employees: 10, billing: "annual" })).toMatchObject({
      platformFee: 19_000,
      perEmployeeTotal: 28_000,
      salaryTransfers: 700,
      vat: 3_578,
      total: 51_278,
    });
  });

  it("rounds VAT to the nearest naira", () => {
    // 25,110 + 40 × 2,500 + 40 × 50 = 127,110; 7.5% = 9,533.25.
    expect(estimateMonthlyCost({ employees: 40, billing: "annual" })).toMatchObject({
      plan: expect.objectContaining({ name: "Growth" }),
      subtotal: 127_110,
      vat: 9_533,
      total: 136_643,
    });
  });

  it("matches the old worked example (Growth, 40 staff, monthly) before VAT", () => {
    expect(estimateMonthlyCost({ employees: 40, billing: "monthly" })).toMatchObject({ subtotal: 129_000 });
  });

  it.each([
    [20, "Starter", 20_000 + 20 * (2_800 + 70)],
    [21, "Growth", 27_000 + 21 * (2_500 + 50)],
    [60, "Growth", 27_000 + 60 * (2_500 + 50)],
    [61, "Scale", 45_000 + 61 * (2_000 + 30)],
    [200, "Scale", 45_000 + 200 * (2_000 + 30)],
  ])("prices %i staff on %s at the plan boundary", (employees, name, subtotal) => {
    const estimate = estimateMonthlyCost({ employees, billing: "monthly" });
    expect(estimate).toMatchObject({ kind: "plan", plan: expect.objectContaining({ name }), subtotal });
  });

  it("returns 'talk to us' above 200 staff", () => {
    expect(estimateMonthlyCost({ employees: 201, billing: "monthly" })).toEqual({ kind: "talk-to-us", employees: 201 });
  });

  it.each([0, -3, 2.5, Number.NaN])("rejects %s employees", (employees) => {
    expect(() => estimateMonthlyCost({ employees, billing: "monthly" })).toThrow(RangeError);
  });
});
