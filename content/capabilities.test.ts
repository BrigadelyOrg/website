import { describe, expect, it } from "vitest";

import { COMING_2027_REMITTANCES, coverageRows, LIVE_REMITTANCES, OBLIGATIONS } from "./capabilities";

describe("capabilities", () => {
  it("names what is live and what is coming, for copy", () => {
    expect(LIVE_REMITTANCES).toBe("PAYE and pension");
    expect(COMING_2027_REMITTANCES).toBe("NHF, NSITF and ITF");
  });

  it("files only what is live (PAYE and pension)", () => {
    expect(OBLIGATIONS.filter((o) => o.files === "yes").map((o) => o.id)).toEqual(["paye", "pension"]);
    expect(OBLIGATIONS.filter((o) => o.status === "coming-2027").every((o) => o.calculates === "coming-2027")).toBe(true);
  });

  it("shows PAYE and pension, and merges NHF, NSITF and ITF", () => {
    expect(coverageRows()).toEqual([
      { names: "PAYE", status: "live", note: "Calculated, deducted, remitted and filed: 1 state on Starter; all states and the FCT on Growth and Scale." },
      { names: "Pension", status: "live", note: "Calculated, deducted, remitted and filed on every plan." },
      { names: "NHF, NSITF and ITF", status: "coming-2027", note: "Coming in 2027." },
    ]);
  });
});
