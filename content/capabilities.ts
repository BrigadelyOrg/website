import { PLANS } from "./pricing";

/**
 * What Brigadely does for each statutory obligation, from the product truth
 * table in docs/seo/execution-brief.md (section 3). Copy about statutory work
 * must agree with this file; the StatutoryCoverage component renders it.
 *
 * Keep the steps apart: calculating, remitting and filing are different jobs,
 * and doing one does not mean the others happen.
 *
 * - "yes": live today.
 * - "coming-2027": announced for 2027, not live.
 * - "unconfirmed": not confirmed, so never claim it (TODO(selim): confirm).
 */
export type Support = "yes" | "coming-2027" | "unconfirmed";

export type Obligation = {
  id: "paye" | "pension" | "nhf" | "nsitf" | "itf";
  name: string;
  fullName: string;
  calculates: Support;
  remits: Support;
  files: Support;
  status: "live" | "coming-2027" | "unconfirmed";
  /** Plain-words detail shown with the obligation. */
  note: string;
};

/** "1 state on Starter; all states and the FCT on Growth and Scale", from PLANS. */
function payeCoverage(): string {
  const names = (paye: string) => PLANS.filter((p) => p.paye === paye).map((p) => p.name).join(" and ");
  return `1 state on ${names("one-state")}; all states and the FCT on ${names("all-states")}`;
}

export const OBLIGATIONS: readonly Obligation[] = [
  {
    id: "paye",
    name: "PAYE",
    fullName: "Pay-As-You-Earn income tax",
    calculates: "yes",
    remits: "yes",
    files: "unconfirmed", // TODO(selim): confirm whether Brigadely files PAYE returns
    status: "live",
    note: `Calculated, deducted and remitted: ${payeCoverage()}.`,
  },
  {
    id: "pension",
    name: "Pension",
    fullName: "Contributory pension (PenCom)",
    calculates: "yes",
    remits: "yes",
    files: "unconfirmed",
    status: "live",
    note: "Calculated, deducted and remitted on every plan.",
  },
  {
    id: "nhf",
    name: "NHF",
    fullName: "National Housing Fund",
    calculates: "unconfirmed", // TODO(selim): confirm whether NHF is calculated today
    remits: "coming-2027",
    files: "unconfirmed",
    status: "coming-2027",
    note: "Remittance coming in 2027.",
  },
  {
    id: "nsitf",
    name: "NSITF",
    fullName: "Nigeria Social Insurance Trust Fund",
    calculates: "unconfirmed", // TODO(selim): confirm whether NSITF is calculated today
    remits: "coming-2027",
    files: "unconfirmed",
    status: "coming-2027",
    note: "Remittance coming in 2027.",
  },
  {
    id: "itf",
    name: "ITF",
    fullName: "Industrial Training Fund",
    calculates: "unconfirmed",
    remits: "unconfirmed",
    files: "unconfirmed",
    status: "unconfirmed",
    note: "TODO(selim): confirm what Brigadely does for ITF.",
  },
];

/** Obligations that are live today (PAYE and pension). */
export const LIVE_OBLIGATIONS = OBLIGATIONS.filter((o) => o.status === "live");
