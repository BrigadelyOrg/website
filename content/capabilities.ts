import { PLANS } from "./pricing";

/**
 * What Brigadely does for each statutory obligation: the product truth table
 * in docs/seo/execution-brief.md (section 3), updated with Selim's answers of
 * 6 December 2026 (PAYE and pension are filed; NHF, NSITF and ITF are neither
 * calculated nor remitted until 2027). Copy about statutory work must agree
 * with this file; the StatutoryCoverage component renders it.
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
  /** The name inside a sentence ("pension", but "PAYE"). */
  inText: string;
  fullName: string;
  calculates: Support;
  remits: Support;
  files: Support;
  status: "live" | "coming-2027" | "unconfirmed";
  /** Plain-words detail shown with the obligation. */
  note: string;
};

/** "1 state on Starter; all states and the FCT on Growth and Scale", from PLANS. */
export function payeCoverage(): string {
  const names = (paye: string) => PLANS.filter((p) => p.paye === paye).map((p) => p.name).join(" and ");
  return `1 state on ${names("one-state")}; all states and the FCT on ${names("all-states")}`;
}

export const OBLIGATIONS: readonly Obligation[] = [
  {
    id: "paye",
    name: "PAYE",
    inText: "PAYE",
    fullName: "Pay-As-You-Earn income tax",
    calculates: "yes",
    remits: "yes",
    files: "yes",
    status: "live",
    note: `Calculated, deducted, remitted and filed: ${payeCoverage()}.`,
  },
  {
    id: "pension",
    name: "Pension",
    inText: "pension",
    fullName: "Contributory pension (PenCom)",
    calculates: "yes",
    remits: "yes",
    files: "yes",
    status: "live",
    note: "Calculated, deducted, remitted and filed on every plan.",
  },
  {
    id: "nhf",
    name: "NHF",
    inText: "NHF",
    fullName: "National Housing Fund",
    calculates: "coming-2027",
    remits: "coming-2027",
    files: "unconfirmed",
    status: "coming-2027",
    note: "Coming in 2027.",
  },
  {
    id: "nsitf",
    name: "NSITF",
    inText: "NSITF",
    fullName: "Nigeria Social Insurance Trust Fund",
    calculates: "coming-2027",
    remits: "coming-2027",
    files: "unconfirmed",
    status: "coming-2027",
    note: "Coming in 2027.",
  },
  {
    id: "itf",
    name: "ITF",
    inText: "ITF",
    fullName: "Industrial Training Fund",
    calculates: "coming-2027",
    remits: "coming-2027",
    files: "unconfirmed",
    status: "coming-2027",
    note: "Coming in 2027.",
  },
];

/** Obligations that are live today (PAYE and pension). */
export const LIVE_OBLIGATIONS = OBLIGATIONS.filter((o) => o.status === "live");

/** "PAYE and pension", "NHF, NSITF and ITF". */
function joinNames(names: string[]): string {
  return names.length < 2 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/** The obligations with a status, named for a sentence: "PAYE and pension" (live), "NHF and NSITF" (coming in 2027). */
export function obligationsIn(status: Obligation["status"]): string {
  return joinNames(OBLIGATIONS.filter((o) => o.status === status).map((o) => o.inText));
}

/** "PAYE and pension": what Brigadely calculates, deducts, remits and files today. */
export const LIVE_REMITTANCES = obligationsIn("live");
/** "NHF, NSITF and ITF": neither calculated nor remitted until 2027. */
export const COMING_2027_REMITTANCES = obligationsIn("coming-2027");

/** The /pricing line under "What every plan includes": "NHF, NSITF and ITF: coming in 2027". */
export const COMING_SOON = `${COMING_2027_REMITTANCES}: coming in 2027`;

export type CoverageRow = { names: string; status: "live" | "coming-2027"; note: string };

/**
 * What may be said publicly, one row per obligation, with obligations that
 * share a status and note merged ("NHF and NSITF"). Unconfirmed obligations
 * are left out: saying nothing is better than a claim nobody has checked.
 */
export function coverageRows(): CoverageRow[] {
  const rows: (CoverageRow & { members: string[] })[] = [];
  for (const o of OBLIGATIONS) {
    if (o.status === "unconfirmed") continue;
    const same = rows.find((row) => row.status === o.status && row.note === o.note);
    if (same) same.members.push(o.name);
    else rows.push({ names: o.name, status: o.status, note: o.note, members: [o.name] });
  }
  return rows.map(({ members, status, note }) => ({ names: joinNames(members), status, note }));
}
