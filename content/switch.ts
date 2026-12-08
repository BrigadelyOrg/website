import type { VersusRow } from "@/components/pages/switch/VersusSection";

import { COMING_2027_REMITTANCES, LIVE_REMITTANCES } from "./capabilities";
import type { FeatureSlug } from "./navigation";

/**
 * The words on /switch, the "Switch to Brigadely" hub. The competitor pages
 * under it come from the CMS (Website pages → Switch to Brigadely). Here Brigadely is
 * compared only with doing the work yourself, never with "other providers":
 * claims about a company belong on its own page, checked and dated.
 */
export const SWITCH_HERO = {
  eyebrow: "The Brigadely advantage",
  heading: "Switch to Brigadely.",
  emphasis: "Brigadely.",
  body: "Salaries, PAYE, pension, suppliers and contractors on one ledger. Leave the spreadsheets, the bank uploads and the chasing behind.",
} as const;

/** The other column of the hub's tables. */
export const BY_HAND = "Doing it yourself";

export const ADVANTAGES: readonly { product: FeatureSlug; label: string; heading: string; body: string; rows: VersusRow[] }[] = [
  {
    product: "payroll",
    label: "Payroll",
    heading: "Payday is one approval.",
    body: "Brigadely works out everyone's pay, pays it from your wallet and sends the payslips. You check the run and approve it.",
    rows: [
      { criterion: "Pay and deductions worked out for every employee", brigadelyMark: "yes", otherMark: "partly" },
      { criterion: "Salaries paid straight from the approved run", brigadelyMark: "yes", otherMark: "no" },
      { criterion: "Payslips sent to everyone, every time", brigadelyMark: "yes", otherMark: "partly" },
    ],
  },
  {
    product: "statutory-compliance",
    label: "Compliance",
    heading: `${LIVE_REMITTANCES} go out with the salaries.`,
    body: `There is no second job after payday. ${COMING_2027_REMITTANCES} join them in 2027.`,
    rows: [
      { criterion: "Remitted to the right authority for you", brigadelyMark: "yes", otherMark: "no" },
      { criterion: "Returns filed for you", brigadelyMark: "yes", otherMark: "no" },
      { criterion: "Proof of every remittance, kept by period", brigadelyMark: "yes", otherMark: "partly" },
    ],
  },
  {
    product: "vendor-payments",
    label: "Everyone else you pay",
    heading: "Suppliers, contractors and claims, in the same place.",
    body: "Every naira that leaves the business sits on one ledger, with who asked for it and who approved it.",
    rows: [
      { criterion: "Invoices checked against the order and the delivery", brigadelyMark: "yes", otherMark: "partly" },
      { criterion: "Withholding tax taken off and recorded", brigadelyMark: "yes", otherMark: "partly" },
      { criterion: "Staff claims approved and paid back from one place", brigadelyMark: "yes", otherMark: "no" },
    ],
  },
];

export const SWITCH_CLOSING = {
  heading: "Make the next payday your first on Brigadely.",
  body: "Bring your staff list. The rest is waiting for you.",
  lead: "creative-director",
} as const;
