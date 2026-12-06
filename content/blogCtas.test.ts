import { describe, expect, it } from "vitest";

import { introCtaFor } from "./blogCtas";

describe("introCtaFor", () => {
  it("matches the category first, then the title", () => {
    expect(introCtaFor("Compliance", "Anything")).toEqual({ stage: "consideration", product: "statutory-compliance" });
    expect(introCtaFor("Guides", "5 Signs Your Business Has Outgrown Manual Expense Tracking")).toEqual({
      stage: "consideration",
      product: "expense-management",
    });
    expect(introCtaFor(null, "Three-Way Match: How to Stop Paying Invoices You Shouldn't")).toEqual({
      stage: "consideration",
      product: "vendor-payments",
    });
  });

  it("uses the pillar when the article has one", () => {
    expect(introCtaFor("Compliance", "Anything", "payables")).toEqual({ stage: "consideration", product: "vendor-payments" });
    expect(introCtaFor("Payroll", "Payroll basics", "receivables-education")).toEqual({ stage: "educational" });
  });

  it("falls back to an educational CTA", () => {
    expect(introCtaFor("News", "Our year in review")).toEqual({ stage: "educational" });
  });
});
