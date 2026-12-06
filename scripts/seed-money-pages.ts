/**
 * Creates the Phase E draft pages (docs/seo/execution-brief.md):
 *
 *   npm run seed:money-pages
 *
 * - Solution pages: accounting-firms, schools, healthcare, finance-teams,
 *   hr-teams, founders. Each new one gets its stock photo (public/img/stock,
 *   uploaded to the media library) as its hero image.
 * - The "Who it's for" menu: four groups, only if the menu is still empty.
 * - Comparisons: brigadely-vs-excel, and an empty brigadely-vs-bujeti.
 *
 * Every page is created as a DRAFT, and a page whose slug already exists is
 * skipped (never changed), so running it twice is safe. It writes to the
 * database in DATABASE_URI (from .env), and uploads photos to the media
 * storage in S3_* (from .env). Review each draft in /admin with the Preview
 * button, resolve the TODO(selim) notes, then publish it yourself.
 *
 * Claims follow content/capabilities.ts and the product truth table: PAYE and
 * pension are calculated, deducted, remitted and filed; NHF, NSITF and ITF come
 * in 2027; multi-client access for accounting firms is live. Anything else
 * that isn't confirmed is a TODO(selim).
 */
import path from "node:path";

import { getPayload } from "payload";

import { STOCK_IMAGES } from "../content/stockImages";
import config from "../payload.config";
import type { Comparison, Solution } from "../payload-types";

type Faq = { question: string; answer: string };
type Item = { title: string; body: string };
type Help = Item & {
  label?: string;
  product?: "payroll" | "statutory-compliance" | "contractor-payments" | "expense-management" | "vendor-payments" | "asset-management";
};

type SolutionSeed = {
  title: string;
  slug: keyof typeof STOCK_IMAGES;
  layout: Solution["layout"];
  menu: { label: string; subtitle: string };
  hero: { eyebrow: string; heading: string; emphasis: string; body: string };
  problems: Item[];
  helps: Help[];
  faqs: Faq[];
  meta: { title: string; description: string };
};

/** The "Who it's for" menu: each group's heading and its pages' slugs, in order. */
const MENU_GROUPS: { heading: string; slugs: SolutionSeed["slug"][] }[] = [
  { heading: "By business size", slugs: ["founders"] },
  { heading: "By team", slugs: ["finance-teams", "hr-teams"] },
  { heading: "By industry", slugs: ["schools", "healthcare"] },
  { heading: "Partners", slugs: ["accounting-firms"] },
];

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
    layout: "partner",
    menu: { label: "Accounting firms", subtitle: "Every client's payroll from one login" },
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
    layout: "industry",
    menu: { label: "Schools", subtitle: "Teachers, support staff and suppliers" },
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
    layout: "industry",
    menu: { label: "Clinics and hospitals", subtitle: "Doctors, nurses, locums and suppliers" },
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
  {
    title: "Finance teams",
    slug: "finance-teams",
    layout: "team",
    menu: { label: "Finance teams", subtitle: "Close each period with every payment on record" },
    hero: {
      eyebrow: "For finance teams",
      heading: "Close every pay period with every payment already on record.",
      emphasis: "already on record.",
      body: "Payroll, PAYE and pension, supplier invoices and expense claims are approved and paid in Brigadely, so the ledger is complete before month end starts.",
    },
    problems: [
      { title: "Three places to reconcile", body: "Salaries leave from the bank, deductions sit in a spreadsheet and remittance receipts arrive by email, so every month starts by matching them up." },
      { title: "Approvals in inboxes", body: "Invoices and expense claims are approved by email or chat, so there is no single record of who approved what, and when." },
      { title: "Withholding tax by hand", body: "Withholding tax on supplier invoices is worked out invoice by invoice and remitted from a separate list." },
    ],
    helps: [
      {
        label: "Payroll runs",
        title: "Payroll approved and paid in one step",
        body: "Brigadely works out gross-to-net for every employee and pays salaries in one approval, with a payslip for each.",
        product: "payroll",
      },
      {
        label: "Remittances",
        title: "PAYE and pension remitted and filed",
        body: "Each payroll run calculates PAYE and pension, remits them to the right authority and files them, with the records kept by period. NHF, NSITF and ITF come in 2027.",
        product: "statutory-compliance",
      },
      {
        label: "Supplier invoices",
        title: "Invoices checked before money moves",
        body: "Each supplier invoice is checked against its purchase order and delivery record, withholding tax is deducted where it is due, and the payment is recorded against the invoice.",
        product: "vendor-payments",
      },
      {
        label: "Expenses",
        title: "Claims with receipts and approvals",
        body: "Staff submit expenses with receipts, the right people approve them, and approved claims are reimbursed and recorded on the ledger.",
        product: "expense-management",
      },
    ],
    faqs: [STATUTORY_FAQ, PLANS_FAQ],
    meta: {
      title: "Payroll and Payables for Finance Teams in Nigeria | Brigadely",
      description: "Pay salaries, remit and file PAYE and pension, check supplier invoices and reimburse claims on one ledger. Built for Nigerian finance teams.",
    },
  },
  {
    title: "HR teams",
    slug: "hr-teams",
    layout: "team",
    menu: { label: "HR teams", subtitle: "Payroll, payslips and deductions" },
    hero: {
      eyebrow: "For HR and people teams",
      heading: "Pay everyone right, on time, with a payslip they understand.",
      emphasis: "a payslip they understand.",
      body: "Run payroll for staff, pay contractors, handle PAYE and pension and reimburse expense claims, from one approval flow and one record.",
    },
    problems: [
      { title: "Pay that changes every month", body: "New starters, leavers, allowances and deductions all change the payroll, and each change has to reach finance before the run." },
      { title: "Questions about deductions", body: "Staff ask why their PAYE or pension changed, and the answer sits in a spreadsheet only one person can read." },
      { title: "Contractors kept elsewhere", body: "Contractors are paid against invoices, with withholding tax instead of PAYE, so they often live in a separate system." },
    ],
    helps: [
      {
        label: "Payroll",
        title: "Payroll and payslips from one approval",
        body: "Set each employee's pay structure once. Brigadely works out gross-to-net on every run and sends each employee a payslip.",
        product: "payroll",
      },
      {
        label: "Statutory deductions",
        title: "PAYE and pension, handled",
        body: "PAYE and pension are calculated, deducted, remitted and filed on each payroll run.",
        product: "statutory-compliance",
      },
      {
        label: "Contractors",
        title: "Contractors on the same ledger",
        body: "Pay contractors against their invoices, with withholding tax deducted where it applies, in naira or USDC.",
        product: "contractor-payments",
      },
      {
        label: "Expense claims",
        title: "Expense claims with receipts",
        body: "Staff submit claims with receipts, managers approve them, and approved claims are reimbursed.",
        product: "expense-management",
      },
    ],
    faqs: [STATUTORY_FAQ, PLANS_FAQ],
    meta: {
      title: "Payroll for HR Teams in Nigeria | Brigadely",
      description: "Run payroll with payslips, remit and file PAYE and pension, pay contractors and reimburse expense claims from one record. Built for Nigerian HR teams.",
    },
  },
  {
    title: "Founders and small businesses",
    slug: "founders",
    layout: "team",
    menu: { label: "Founders and small businesses", subtitle: "Payroll without a finance team" },
    hero: {
      eyebrow: "For founders",
      heading: "Payroll and payments, without hiring a finance team.",
      emphasis: "without hiring a finance team.",
      body: "Pay staff and contractors, remit PAYE and pension and pay suppliers from one place, so the money side of the business runs while you build.",
    },
    problems: [
      { title: "Payroll the night before payday", body: "Salaries are worked out in a spreadsheet the night before payday and checked by the one person who understands it." },
      { title: "Compliance you can't see", body: "PAYE and pension are due every month, and it is hard to tell whether last month's remittance went through." },
      { title: "Payments in every app", body: "Contractors, suppliers and staff claims are paid from different apps, so nobody can say what the business spent this month." },
    ],
    helps: [
      {
        label: "Payroll",
        title: "Payroll in one approval",
        body: "Brigadely works out each employee's net pay, pays everyone in one approval and sends the payslips.",
        product: "payroll",
      },
      {
        label: "Compliance",
        title: "PAYE and pension remitted and filed",
        body: "PAYE and pension are calculated, deducted, remitted and filed on each payroll run, so compliance doesn't depend on remembering.",
        product: "statutory-compliance",
      },
      {
        label: "Contractors",
        title: "Contractors paid in naira or USDC",
        body: "Pay contractors at home or abroad against their invoices, with withholding tax deducted where it applies.",
        product: "contractor-payments",
      },
      {
        label: "Suppliers",
        title: "Suppliers paid from the same ledger",
        body: "Pay suppliers from your Brigadely wallet, with each payment recorded against its invoice.",
        product: "vendor-payments",
      },
    ],
    faqs: [PLANS_FAQ, STATUTORY_FAQ],
    meta: {
      title: "Payroll for Founders and Small Businesses in Nigeria | Brigadely",
      description: "Pay staff and contractors, remit and file PAYE and pension and pay suppliers from one place, without hiring a finance team. Built for Nigerian founders.",
    },
  },
];

const today = new Date();
const checkedOn = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate(), 12)).toISOString();

type ComparisonSeed = Pick<
  Comparison,
  "title" | "slug" | "competitor" | "intro" | "checkedOn" | "rows" | "bestForBrigadely" | "bestForOther" | "faqs" | "meta"
>;

const COMPARISONS: ComparisonSeed[] = [
  {
    title: "Brigadely vs Excel for payroll",
    slug: "brigadely-vs-excel",
    competitor: "Spreadsheets",
    intro:
      "Many Nigerian businesses run payroll in a spreadsheet. Here is how that compares with running it on Brigadely, the financial operating system for every payment out of your business.",
    checkedOn,
    rows: [
      {
        category: "Statutory compliance",
        criterion: "Working out PAYE and pension",
        brigadely: "Calculated on each payroll run from each employee's pay structure.",
        brigadelyMark: "yes",
        other: "Formulas you build and keep up to date yourself.",
        otherMark: "partly",
      },
      {
        category: "Statutory compliance",
        criterion: "Remitting and filing",
        brigadely: "PAYE and pension are remitted to the right authority and filed.",
        brigadelyMark: "yes",
        other: "Done separately, outside the spreadsheet.",
        otherMark: "no",
      },
      {
        category: "Running payroll",
        criterion: "Paying salaries",
        brigadely: "Paid from your Brigadely wallet in one approval.",
        brigadelyMark: "yes",
        other: "Exported or typed into your bank, then paid.",
        otherMark: "no",
      },
      {
        category: "Running payroll",
        criterion: "Payslips",
        brigadely: "One for every employee, every run.",
        brigadelyMark: "yes",
        other: "Made by hand or from a template.",
        otherMark: "partly",
      },
      {
        category: "One ledger",
        criterion: "Audit trail",
        brigadely: "Every calculation, approval and payment on record by period.",
        brigadelyMark: "yes",
        other: "Depends on version history and careful file handling.",
        otherMark: "partly",
      },
      {
        category: "One ledger",
        criterion: "Suppliers and contractors",
        brigadely: "Paid and recorded on the same ledger.",
        brigadelyMark: "yes",
        other: "A separate sheet or system.",
        otherMark: "no",
      },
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

/** Uploads a stock photo from public/img/stock to the media library. */
async function uploadStockImage(key: keyof typeof STOCK_IMAGES): Promise<number> {
  const image = STOCK_IMAGES[key];
  const media = await payload.create({
    collection: "media",
    data: { alt: image.alt },
    filePath: path.join(process.cwd(), "public", image.src),
  });
  return media.id;
}

const solutionIds = new Map<string, number>();
for (const page of SOLUTIONS) {
  const { docs } = await payload.find({ collection: "solutions", where: { slug: { equals: page.slug } }, limit: 1, depth: 0 });
  if (docs[0]) {
    solutionIds.set(page.slug, docs[0].id);
    skipped++;
    continue;
  }
  const image = await uploadStockImage(page.slug);
  const doc = await payload.create({
    collection: "solutions",
    data: { ...page, hero: { ...page.hero, image }, status: "draft", cta: { stage: "decision" } },
  });
  solutionIds.set(page.slug, doc.id);
  created++;
}

// The menu: only filled in if nobody has set it up yet.
const menu = await payload.findGlobal({ slug: "solutions-menu", depth: 0 });
if ((menu.groups ?? []).length === 0) {
  await payload.updateGlobal({
    slug: "solutions-menu",
    data: {
      groups: MENU_GROUPS.map((group) => ({
        heading: group.heading,
        pages: group.slugs.map((slug) => solutionIds.get(slug)).filter((id): id is number => id !== undefined),
      })),
    },
  });
  console.log("The Who it's for menu was set up with four groups.");
} else {
  console.log("The Who it's for menu already has groups; left unchanged.");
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
console.log("Pages only appear in the Who it's for menu once they are published.");
process.exit(0);
