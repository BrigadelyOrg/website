import type { FeatureSlug } from "./navigation";

export type Screen = { src: string; alt: string; width: number; height: number };

/**
 * The pictures of Brigadely shown across the site. The files are in
 * /public/img/screens; the figures on them are examples and say so.
 * - To change a picture everywhere, replace its file and update its size and alt text here.
 * - To show a different one in one place, add it here and use its name there: <ProductScreen name="…" />.
 */
export const PRODUCT_SCREENS = {
  "ledger-wide": {
    src: "/img/screens/ledger-wide.png",
    alt: "Brigadely's ledger: ₦9,800,000 going out this month to staff, tax and pension authorities, a supplier, a contractor and an expense claim",
    width: 2560,
    height: 1832,
  },
  ledger: {
    src: "/img/screens/ledger.png",
    alt: "Brigadely's ledger: ₦9,800,000 going out this month to staff, tax and pension authorities, a supplier, a contractor and an expense claim",
    width: 1520,
    height: 1900,
  },
  onboarding: {
    src: "/img/screens/onboarding.png",
    alt: "An emailed contract from an employer with the role, start date and pay, the scope of work attached as a PDF, and a Review and sign button; marked invited, signed and onboarded",
    width: 1520,
    height: 1500,
  },
  payroll: {
    src: "/img/screens/payroll.png",
    alt: "A payroll run for 24 staff: gross pay, PAYE and pension taken off, and the net pay, approved with payslips sent",
    width: 1520,
    height: 1100,
  },
  "statutory-compliance": {
    src: "/img/screens/statutory-compliance.png",
    alt: "This month's remittances: PAYE and pension filed; NHF, NSITF and ITF from 2027",
    width: 1520,
    height: 1052,
  },
  "contractor-payments": {
    src: "/img/screens/contractor-payments.png",
    alt: "A contractor payout with withholding tax taken off, scheduled for Friday, and a contractor abroad paid in USDC",
    width: 1520,
    height: 1236,
  },
  "expense-management": {
    src: "/img/screens/expense-management.png",
    alt: "A fuel and tolls claim with its receipt attached: submitted, then waiting for a line manager's review",
    width: 1520,
    height: 1344,
  },
  "vendor-payments": {
    src: "/img/screens/vendor-payments.png",
    alt: "A supplier invoice matched to its order and delivery, with withholding tax taken off and the amount paid",
    width: 1520,
    height: 1008,
  },
  "asset-management": {
    src: "/img/screens/asset-management.png",
    alt: "A laptop in the asset register with its cost, this month's depreciation and its book value",
    width: 1520,
    height: 1048,
  },
  clients: {
    src: "/img/screens/clients.png",
    alt: "An accounting firm's four client businesses in Brigadely, each with its latest payroll, filing or payment",
    width: 1520,
    height: 1276,
  },
} satisfies Record<FeatureSlug, Screen> & Record<string, Screen>;

export type ScreenName = keyof typeof PRODUCT_SCREENS;
