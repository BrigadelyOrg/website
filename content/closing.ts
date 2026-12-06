import type { FeatureSlug } from "./navigation";
import type { StockKey } from "./stockImages";

/**
 * The closing band's words and faces on each product page (components/cta/Cta.tsx).
 * `lead` is the photo in the middle of the band: the person that page is about.
 */
export const PRODUCT_CLOSING: Record<FeatureSlug, { heading: string; body: string; lead: StockKey }> = {
  payroll: {
    heading: "Give your team a payday they can count on.",
    body: "Set up your staff, approve the run, and everyone gets paid with a payslip.",
    lead: "restaurant-owner",
  },
  "statutory-compliance": {
    heading: "Have your PAYE and pension in before anyone asks.",
    body: "Remitted and filed with each payroll run, with the record there when you need it.",
    lead: "finance-manager",
  },
  "contractor-payments": {
    heading: "Pay the people behind the work, wherever they are.",
    body: "One place for their agreements, their invoices and their payouts.",
    lead: "creative-director",
  },
  "expense-management": {
    heading: "Nobody should be out of pocket for doing their job.",
    body: "Staff send the receipt, a manager approves it, and they get their money back.",
    lead: "founder-portrait",
  },
  "vendor-payments": {
    heading: "Be the customer your suppliers like working with.",
    body: "Check the invoice, take off the withholding tax and pay, all in one place.",
    lead: "supplier",
  },
  "asset-management": {
    heading: "Know what the business owns, and who has it.",
    body: "From the day you buy it to the day you sell it, on the same ledger as everything else.",
    lead: "cfo",
  },
};
