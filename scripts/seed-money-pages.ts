/**
 * Creates the Phase E draft pages (docs/seo/execution-brief.md):
 *
 *   npm run seed:money-pages
 *
 * - Solution pages: accounting-firms, schools, healthcare.
 * - Comparisons: brigadely-vs-excel, and an empty brigadely-vs-bujeti.
 *
 * Every page is created as a DRAFT, and a page whose slug already exists is
 * skipped (never changed), so running it twice is safe. It writes to the
 * database in DATABASE_URI (from .env). Review each draft in /admin with the
 * Preview button, resolve the TODO(selim) notes, then publish it yourself.
 *
 * Claims follow content/capabilities.ts and the product truth table: PAYE and
 * pension are calculated, deducted, remitted and filed; NHF, NSITF and ITF come
 * in 2027; multi-client access for accounting firms is live. Anything else
 * that isn't confirmed is a TODO(selim).
 */
import { getPayload } from "payload";

import config from "../payload.config";

type Faq = { question: string; answer: string };
type Item = { title: string; body: string };
type Help = Item & { product?: "payroll" | "statutory-compliance" | "contractor-payments" | "expense-management" | "vendor-payments" | "asset-management" };

type SolutionSeed = {
  title: string;
  slug: string;
  hero: { eyebrow: string; heading: string; emphasis: string; body: string };
  problems: Item[];
  helps: Help[];
  faqs: Faq[];
  meta: { title: string; description: string };
};

const PLANS_FAQ: Faq = {
  question: "Which plan would we need?",
  answer:
    "Plans go by team size: Starter for 1 to 20 staff, Growth for 21 to 60 and Scale for 61 to 200. Every plan has a 30-day free trial; see the pricing page for the fees.",
};
const STATUTORY_FAQ: Faq = {
  question: "Does Brigadely file PAYE and pension for us?",
  answer:
    "Yes. PAYE and pension are calculated, deducted, remitted and filed on each payroll run. NHF, NSITF and ITF are coming in 2027.",
};

const SOLUTIONS: SolutionSeed[] = [
  {
    title: "Accounting firms",
    slug: "accounting-firms",
    hero: {
      eyebrow: "For accounting firms",
      heading: "Run payroll and remittances for every client from one login.",
      emphasis: "one login.",
      body: "Manage your clients' payroll, PAYE and pension on Brigadely, with every deduction, remittance and filing recorded against each client.",
    },
    problems: [
      { title: "A spreadsheet for every client", body: "Each client's payroll lives in its own workbook, rebuilt every month, with formulas only one person on the team understands." },
      { title: "PAYE owed to several states", body: "PAYE goes to the State Internal Revenue Service where each employee lives, so one client can owe more than one state every month." },
      { title: "Evidence scattered everywhere", body: "When a client needs a tax clearance certificate or faces an audit, proof of what was remitted is spread across bank statements and email." },
    ],
    helps: [
      {
        title: "Every client from one login",
        body: "Switch between the businesses you manage without separate accounts. TODO(selim): confirm how each client's records are kept apart.",
        product: "payroll",
      },
      {
        title: "PAYE and pension calculated, remitted and filed",
        body: "Each payroll run works out PAYE and pension for the client's staff, remits them to the right authority and files them, with the records kept by period.",
        product: "statutory-compliance",
      },
      {
        title: "Records ready for year end",
        body: "Remittances sit against the payroll run that produced them, ready for annual returns and tax clearance applications.",
        product: "statutory-compliance",
      },
      {
        title: "Supplier and contractor payments",
        body: "Pay a client's suppliers and contractors from the same ledger, with withholding tax recorded on each payment.",
        product: "vendor-payments",
      },
      {
        title: "What the firm sees and what the client sees",
        body: "TODO(selim): describe what the firm can see and do, what the client sees, and who approves each payment.",
      },
      {
        title: "Partner route",
        body: "TODO(selim): describe the partner programme for accounting firms (pricing, referral or reseller terms), or remove this item.",
      },
    ],
    faqs: [
      {
        question: "Can we manage several clients from one Brigadely login?",
        answer: "Yes. Accounting firms can manage payroll and statutory remittance for multiple client businesses from one login.",
      },
      STATUTORY_FAQ,
      { question: "How are firms billed for client businesses?", answer: "TODO(selim): confirm how firms are billed for client accounts." },
    ],
    meta: {
      title: "Payroll for Accounting Firms in Nigeria | Brigadely",
      description: "Manage clients' payroll, PAYE and pension from one login. Every deduction, remittance and filing recorded against each client, on one ledger.",
    },
  },
  {
    title: "Schools",
    slug: "schools",
    hero: {
      eyebrow: "For schools",
      heading: "Pay teachers and staff, and remit PAYE and pension, on one ledger.",
      emphasis: "on one ledger.",
      body: "Run payroll for teaching and non-teaching staff, pay suppliers and contractors, and keep every payment on record for your proprietor or board.",
    },
    problems: [
      { title: "Fees by term, salaries every month", body: "School fees arrive by term while salaries go out every month, so each payroll has to be planned and approved with care." },
      { title: "Different staff, different pay", body: "Full-time teachers, support staff and visiting instructors are paid differently, and contractors are taxed differently from employees." },
      { title: "Remittances done by hand", body: "When PAYE and pension are worked out in a spreadsheet, mistakes and late remittances follow, and staff ask why their pension statements don't match." },
    ],
    helps: [
      { title: "Payroll in one approval", body: "Run payroll for every member of staff in one approval, with a payslip for each.", product: "payroll" },
      { title: "PAYE and pension, handled", body: "PAYE and pension are calculated, deducted, remitted and filed on each payroll run.", product: "statutory-compliance" },
      { title: "Visiting instructors and contractors", body: "Pay contractors on the same ledger as your staff, with withholding tax recorded.", product: "contractor-payments" },
      { title: "Suppliers and staff claims", body: "Pay suppliers and reimburse staff expenses from your Brigadely wallet, with every payment recorded.", product: "vendor-payments" },
    ],
    faqs: [PLANS_FAQ, STATUTORY_FAQ],
    meta: {
      title: "Payroll for Schools in Nigeria | Brigadely",
      description: "Pay teaching and non-teaching staff, remit and file PAYE and pension, and pay suppliers and contractors from one ledger. Built for Nigerian schools.",
    },
  },
  {
    title: "Clinics and hospitals",
    slug: "healthcare",
    hero: {
      eyebrow: "For clinics and hospitals",
      heading: "Payroll and remittances for clinics and hospitals, on one ledger.",
      emphasis: "on one ledger.",
      body: "Pay doctors, nurses and support staff, remit PAYE and pension, and pay suppliers, with every payment on one record.",
    },
    problems: [
      { title: "Allowances that change every month", body: "Call duty, night shifts and other allowances change from month to month, so net pay has to be worked out again on every run." },
      { title: "Locums and visiting consultants", body: "Locum staff and visiting consultants are often paid as contractors, with withholding tax to deduct and records to keep." },
      { title: "Suppliers who need paying on time", body: "Drugs and consumables suppliers need paying promptly, with each invoice matched to its approval." },
    ],
    helps: [
      {
        title: "Gross-to-net from your pay structure",
        body: "Set pay as basic salary and allowances, and Brigadely works out each net figure before you approve the run. TODO(selim): confirm how variable allowances are entered each month.",
        product: "payroll",
      },
      { title: "PAYE and pension, handled", body: "PAYE and pension are calculated, deducted, remitted and filed on each payroll run.", product: "statutory-compliance" },
      { title: "Locums and consultants", body: "Pay contractors on the same ledger as your staff, with withholding tax recorded.", product: "contractor-payments" },
      { title: "Supplier payments", body: "Pay suppliers from your Brigadely wallet, with each payment recorded against its invoice and approval.", product: "vendor-payments" },
    ],
    faqs: [PLANS_FAQ, STATUTORY_FAQ],
    meta: {
      title: "Payroll for Clinics & Hospitals in Nigeria | Brigadely",
      description: "Pay doctors, nurses and support staff, remit and file PAYE and pension, and pay locums and suppliers from one ledger. Built for Nigerian healthcare.",
    },
  },
];

const today = new Date();
const checkedOn = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate(), 12)).toISOString();

const COMPARISONS = [
  {
    title: "Brigadely vs Excel for payroll",
    slug: "brigadely-vs-excel",
    competitor: "Spreadsheets",
    intro:
      "Many Nigerian businesses run payroll in a spreadsheet. Here is how that compares with running it on Brigadely, the financial operating system for every payment out of your business.",
    checkedOn,
    rows: [
      { criterion: "Working out PAYE and pension", brigadely: "Calculated on each payroll run from each employee's pay structure.", other: "Formulas you build and keep up to date yourself." },
      { criterion: "Remitting and filing", brigadely: "PAYE and pension are remitted to the right authority and filed.", other: "Done separately, outside the spreadsheet." },
      { criterion: "Paying salaries", brigadely: "Paid from your Brigadely wallet in one approval.", other: "Exported or typed into your bank, then paid." },
      { criterion: "Payslips", brigadely: "One for every employee, every run.", other: "Made by hand or from a template." },
      { criterion: "Audit trail", brigadely: "Every calculation, approval and payment on record by period.", other: "Depends on version history and careful file handling." },
      { criterion: "Suppliers and contractors", brigadely: "Paid and recorded on the same ledger.", other: "A separate sheet or system." },
    ],
    bestForBrigadely: "Businesses with 5 to 200 staff that want payroll, PAYE and pension remittance and supplier payments in one place.",
    bestForOther: "Very small teams with simple pay, and someone confident maintaining tax formulas and remitting by hand.",
    faqs: [
      { question: "Can we bring our employee records across from a spreadsheet?", answer: "Yes. You can import your employee records when you set up Brigadely." },
      { question: "What does Brigadely cost compared with a spreadsheet?", answer: "Plans go by team size, with a platform fee and a fee per employee paid; see the pricing page. Every plan has a 30-day free trial." },
    ],
    meta: {
      title: "Brigadely vs Excel for Payroll in Nigeria | Brigadely",
      description: "How running payroll in a spreadsheet compares with Brigadely: PAYE and pension, remittance and filing, salary payments, payslips and audit trail.",
    },
  },
  {
    title: "Brigadely vs Bujeti",
    slug: "brigadely-vs-bujeti",
    competitor: "Bujeti",
    intro: "TODO(selim): verified competitor facts. Add rows only with facts checked on Bujeti's own site, and set the checked-on date.",
    checkedOn: null,
    rows: [],
    bestForBrigadely: "",
    bestForOther: "",
    faqs: [],
    meta: { title: "", description: "" },
  },
];

const payload = await getPayload({ config });
let created = 0;
let skipped = 0;

async function exists(collection: "solutions" | "comparisons", slug: string) {
  const { totalDocs } = await payload.count({ collection, where: { slug: { equals: slug } } });
  return totalDocs > 0;
}

for (const page of SOLUTIONS) {
  if (await exists("solutions", page.slug)) {
    skipped++;
    continue;
  }
  await payload.create({ collection: "solutions", data: { ...page, status: "draft", cta: { stage: "decision" } } });
  created++;
}
for (const page of COMPARISONS) {
  if (await exists("comparisons", page.slug)) {
    skipped++;
    continue;
  }
  await payload.create({ collection: "comparisons", data: { ...page, status: "draft" } });
  created++;
}

console.log(`Summary: ${created} drafts created, ${skipped} skipped (already existed). Nothing was published.`);
console.log("Review them in /admin → Pages, use Preview, resolve the TODO(selim) notes, then publish.");
process.exit(0);
