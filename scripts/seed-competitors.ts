/**
 * Drafts for "Switch to Brigadely" (Website pages in /admin): Brigadely against
 * spreadsheets, PaidHR, Bujeti, SeamlessHR, Lenco, Duplo and Aster BI.
 *
 *   npm run seed:competitors
 *
 * Run it after the deploy that adds these pages: it writes to the database in
 * DATABASE_URI (from .env), which needs their fields. Every page is created as
 * a DRAFT. A page that exists is left alone, except a draft whose intro still
 * starts with "TODO(selim)" (the empty Bujeti one), which is filled in. Running
 * it twice is safe.
 *
 * Facts about each company were read on its own site on READ_ON (the pages are
 * listed with each one), except Lenco's: see its note. Read them again, and
 * update "Facts checked on", before publishing. Something a site doesn't
 * mention is "not listed" with no mark, never a "No".
 */
import { getPayload } from "payload";

import config from "../payload.config";
import type { Comparison } from "../payload-types";

const READ_ON = "2026-12-06T12:00:00.000Z";
const NOT_LISTED = "Not listed on its product or pricing pages.";

type Row = NonNullable<Comparison["rows"]>[number];
type Ours = Pick<Row, "brigadely" | "brigadelyMark">;

/** Brigadely's side of a row, the same on every page (content/capabilities.ts, featurePages.ts and pricing.ts). */
const OURS = {
  statutory: { brigadely: "Calculated, remitted and filed on every run.", brigadelyMark: "yes" },
  states: { brigadely: "One state on Starter. All states and the FCT on Growth and Scale.", brigadelyMark: "yes" },
  payslips: { brigadely: "Sent to every employee, every run.", brigadelyMark: "yes" },
  calculation: { brigadely: "Gross to net for every employee, with a payslip.", brigadelyMark: "yes" },
  oneApproval: { brigadely: "Salaries go out when you approve the run.", brigadelyMark: "yes" },
  suppliers: { brigadely: "Checked against the order and delivery, then paid with withholding tax taken off.", brigadelyMark: "yes" },
  claims: { brigadely: "Approved and paid back from the same ledger.", brigadelyMark: "yes" },
  assets: { brigadely: "Assets, depreciation and disposals on the same ledger.", brigadelyMark: "yes" },
  contracts: { brigadely: "Email a contract with the scope of work attached. One link signs it and onboards them.", brigadelyMark: "yes" },
} satisfies Record<string, Ours>;
/** TODO(selim): confirm each row that uses this (cards, hiring and reviews, early pay, payroll loans, customer invoices, e-invoicing, financial statements). */
const NOT_OURS = { brigadely: "Not part of Brigadely.", brigadelyMark: "no" } satisfies Ours;
const OUR_PRICE = "Starter is ₦20,000 a month, plus ₦2,800 for each employee.";

const STAFF_LIST_FAQ = { question: "Can we bring our staff list with us?", answer: "Yes. You can import your employee records when you set up Brigadely." };
const PLANS_FAQ = {
  question: "Which plan would we need?",
  answer:
    "Plans go by team size: Starter for 1 to 20 staff, Growth for 21 to 60 and Scale for 61 to 200. Every plan has a 30-day free trial; see the pricing page for the fees.",
};

type Draft = Pick<
  Comparison,
  "title" | "slug" | "competitor" | "intro" | "summary" | "sections" | "checkedOn" | "rows" | "bestForBrigadely" | "bestForOther" | "faqs" | "meta"
>;

const DRAFTS: Draft[] = [
  {
    title: "Brigadely vs Excel for payroll",
    slug: "brigadely-vs-excel",
    competitor: "Spreadsheets",
    intro:
      "Many Nigerian businesses run payroll in a spreadsheet. Here is how that compares with running it on Brigadely, the financial operating system for every payment out of your business.",
    summary: "What changes when payroll, PAYE and pension stop living in a workbook.",
    checkedOn: READ_ON,
    sections: [
      {
        category: "Statutory compliance",
        product: "statutory-compliance",
        heading: "The formulas were only half the job.",
        body: "A spreadsheet can work out PAYE. It can't pay it to the state, file it, or prove you did.",
      },
      {
        category: "Running payroll",
        product: "payroll",
        heading: "From a finished sheet to paid salaries.",
        body: "On Brigadely, approving the run is what pays people. Nothing gets copied into a banking app.",
      },
      {
        category: "One ledger",
        product: "vendor-payments",
        heading: "One record, not a folder of versions.",
        body: "Staff, suppliers and contractors on the same ledger, with who approved what and when.",
      },
    ],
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
    // bujeti.com: /payroll, /pricing, /tax-management, /expense-management and the FAQs on them.
    intro:
      "Both bring a Nigerian business's payroll, payments and expenses into one place. They start from different ends: Bujeti from cards and spending, Brigadely from the people you pay and what you owe on their salaries.",
    summary: "Two ways to run the money going out: one starts from cards and budgets, the other from payroll and what you owe on it.",
    checkedOn: READ_ON,
    sections: [
      {
        category: "PAYE and pension",
        product: "statutory-compliance",
        heading: "Filing comes with every plan.",
        body: "Brigadely remits and files PAYE and pension on each payroll run, whichever plan you are on.",
      },
      {
        category: "What you pay for",
        product: "payroll",
        heading: "Priced by team size, with logins included.",
        body: "Bujeti charges for each user, and less for each employee paid. Which costs less depends on how many of your people need to sign in.",
      },
      {
        category: "Beyond payday",
        product: "asset-management",
        heading: "From the contract to the laptop.",
        body: "Brigadely covers the start of a job and the equipment that goes with it. Bujeti covers company cards.",
      },
    ],
    rows: [
      {
        category: "PAYE and pension",
        criterion: "Tax filing",
        brigadely: "PAYE and pension filed on every plan.",
        brigadelyMark: "yes",
        other: "An add-on on Starter and Growth. Included on Scale and Business.",
        otherMark: "partly",
      },
      {
        category: "PAYE and pension",
        criterion: "Staff in more than one state",
        brigadely: "One state on Starter. All states and the FCT on Growth and Scale.",
        brigadelyMark: "yes",
        other: "One state on Starter. More than one from Growth.",
        otherMark: "yes",
      },
      {
        category: "PAYE and pension",
        criterion: "NHF and ITF",
        brigadely: "Coming in 2027.",
        brigadelyMark: "no",
        other: "Both listed on its payroll page.",
        otherMark: "yes",
      },
      {
        category: "What you pay for",
        criterion: "People who can sign in",
        brigadely: "3, 8 or 15 logins included, by plan.",
        other: "Starter, Growth and Scale are priced per user.",
      },
      {
        category: "What you pay for",
        criterion: "Each employee paid",
        brigadely: "₦2,000 to ₦2,800 a month, by plan.",
        other: "₦500 to ₦750 a month, by plan.",
      },
      {
        category: "What you pay for",
        criterion: "Trying it first",
        brigadely: "30 days free.",
        other: "The first two payroll runs are free.",
      },
      {
        category: "Beyond payday",
        criterion: "Contracts and onboarding",
        brigadely: "Email a contract with the scope of work attached. One link signs it and onboards them.",
        brigadelyMark: "yes",
        other: "Not listed on its product or pricing pages.",
      },
      {
        category: "Beyond payday",
        criterion: "Asset register",
        brigadely: "Assets, depreciation and disposals on the same ledger.",
        brigadelyMark: "yes",
        other: "Not listed on its product or pricing pages.",
      },
      {
        category: "Beyond payday",
        criterion: "Company cards",
        ...NOT_OURS,
        other: "Naira and US dollar cards, physical and virtual.",
        otherMark: "yes",
      },
    ],
    bestForBrigadely: "Businesses with up to 200 staff where salaries, PAYE and pension are the biggest job each month, and several people need to see them.",
    bestForOther: "Businesses that want company cards, budgets and a link to QuickBooks, Xero or Zoho Books first, with payroll alongside.",
    faqs: [
      { question: "Can we bring our staff list with us?", answer: "Yes. You can import your employee records when you set up Brigadely." },
      PLANS_FAQ,
    ],
    meta: {
      title: "Brigadely vs Bujeti: Payroll, Tax and Pricing Compared",
      description: "Brigadely and Bujeti side by side for Nigerian businesses: PAYE and pension filing, what each charges for, cards, contracts and who each one suits.",
    },
  },
  {
    title: "Brigadely vs PaidHR",
    slug: "brigadely-vs-paidhr",
    competitor: "PaidHR",
    // paidhr.com: the home page, /pricing, /platform/payroll, /platform/statutory-remittance, /platform/hr-tools-workflows,
    // /platform/paidhiring, /platform/global-payroll-employers and /earned-wage-access-pade/employees.
    intro:
      "Both pay your staff and remit what you owe on their salaries. PaidHR goes further into HR. Brigadely goes further into everything else the business pays for.",
    summary: "Both handle payday. One goes deeper into HR, the other into the rest of the money going out.",
    checkedOn: READ_ON,
    sections: [
      {
        category: "Payday",
        product: "payroll",
        heading: "Payday works on both.",
        body: "Pay worked out, payslips sent, PAYE and pension filed. PaidHR also files NHF and NSITF today.",
      },
      {
        category: "The rest of the money going out",
        product: "vendor-payments",
        heading: "Salaries are only part of what you pay.",
        body: "Brigadely puts suppliers, staff claims and company equipment on the same ledger as payroll.",
      },
      {
        category: "Looking after people",
        heading: "PaidHR has more for HR.",
        body: "If hiring, reviews and staff benefits are what you are shopping for, it offers more of them.",
      },
      { category: "Price", heading: "A price you can see before you call.", body: null },
    ],
    rows: [
      { category: "Payday", criterion: "PAYE and pension", ...OURS.statutory, other: "Remitted and filed after the payroll run.", otherMark: "yes" },
      { category: "Payday", criterion: "NHF and NSITF", brigadely: "Coming in 2027.", brigadelyMark: "no", other: "Both filed today.", otherMark: "yes" },
      { category: "Payday", criterion: "Staff in more than one state", ...OURS.states, other: "Tax and pension remitted across states.", otherMark: "yes" },
      { category: "Payday", criterion: "Payslips", ...OURS.payslips, other: "Made with each run, on the web and in its app.", otherMark: "yes" },
      { category: "The rest of the money going out", criterion: "Supplier invoices", ...OURS.suppliers, other: NOT_LISTED },
      { category: "The rest of the money going out", criterion: "Staff expense claims", ...OURS.claims, other: NOT_LISTED },
      { category: "The rest of the money going out", criterion: "Asset register", ...OURS.assets, other: NOT_LISTED },
      { category: "Looking after people", criterion: "Hiring and performance", ...NOT_OURS, other: "Applicant tracking, goals and performance reviews.", otherMark: "yes" },
      { category: "Looking after people", criterion: "Pay before payday", ...NOT_OURS, other: "Staff can draw what they have earned so far, for a 4% fee.", otherMark: "yes" },
      { category: "Looking after people", criterion: "Starting a new hire", ...OURS.contracts, other: "Employee onboarding and document management.", otherMark: "yes" },
      { category: "Price", criterion: "What it costs", brigadely: OUR_PRICE, other: "No prices on its pricing page." },
      { category: "Price", criterion: "Team size", brigadely: "Plans for 1 to 200 staff.", other: "Plans start at 20 staff." },
    ],
    bestForBrigadely: "Businesses with up to 200 staff that want salaries, suppliers and claims in one place, and a price they can work out themselves.",
    bestForOther: "Teams of 20 or more that want hiring, performance reviews and staff benefits alongside payroll.",
    faqs: [STAFF_LIST_FAQ, PLANS_FAQ],
    meta: {
      title: "Brigadely vs PaidHR: Payroll, Suppliers and Price",
      description: "Brigadely and PaidHR compared for Nigerian businesses: PAYE and pension, supplier payments and claims, HR features, price and who each one suits.",
    },
  },
  {
    title: "Brigadely vs SeamlessHR",
    slug: "brigadely-vs-seamlesshr",
    competitor: "SeamlessHR",
    // seamlesshr.com: /pricing (plans and the full feature list), /payroll-software-for-businesses, /hr-management-software and /ng.
    intro:
      "SeamlessHR is a full HR suite with payroll in it, used by some of Nigeria's larger companies. Brigadely starts from the money going out, and is built for teams of up to 200.",
    summary: "A full HR suite with payroll inside it, or one ledger for everything a smaller team pays out.",
    checkedOn: READ_ON,
    sections: [
      {
        category: "PAYE and pension",
        product: "statutory-compliance",
        heading: "Worked out, paid and filed.",
        body: "Getting the figure right is the first step. Brigadely takes PAYE and pension all the way to filed.",
      },
      {
        category: "Paying for everything else",
        product: "vendor-payments",
        heading: "Your suppliers get paid here too.",
        body: "Invoices, claims and equipment sit on the same ledger as the payroll.",
      },
      {
        category: "Running HR",
        heading: "SeamlessHR is the bigger HR suite.",
        body: "Reviews, hiring, attendance and learning are what it is built for.",
      },
      { category: "Price", heading: "Work out your own bill.", body: null },
    ],
    rows: [
      { category: "PAYE and pension", criterion: "PAYE", ...OURS.statutory, other: "Tax computation is on its feature list. Remitting and filing PAYE aren't mentioned." },
      { category: "PAYE and pension", criterion: "Pension", brigadely: "Calculated, remitted and filed on every run.", brigadelyMark: "yes", other: "Calculated and remitted.", otherMark: "yes" },
      { category: "Paying for everything else", criterion: "Supplier invoices", ...OURS.suppliers, other: NOT_LISTED },
      { category: "Paying for everything else", criterion: "Staff expense claims", brigadely: "On every plan, paid back from the same ledger.", brigadelyMark: "yes", other: "From its second plan, Core.", otherMark: "yes" },
      { category: "Running HR", criterion: "Reviews, hiring and attendance", ...NOT_OURS, other: "All three, with learning as well.", otherMark: "yes" },
      { category: "Running HR", criterion: "Borrowing to cover payroll", ...NOT_OURS, other: "Payroll financing.", otherMark: "yes" },
      { category: "Price", criterion: "What it costs", brigadely: OUR_PRICE, other: "By quote only." },
      { category: "Price", criterion: "Trying it first", brigadely: "30 days free.", other: "By booking a demo." },
    ],
    bestForBrigadely: "Teams of up to 200 without an HR department, where the same few people run payroll, pay suppliers and answer to the tax office.",
    bestForOther: "Larger companies with an HR team that need reviews, hiring and attendance, and links to systems like SAP, Oracle, Sage or Microsoft Dynamics.",
    faqs: [STAFF_LIST_FAQ, PLANS_FAQ],
    meta: {
      title: "Brigadely vs SeamlessHR: Which Suits Your Team?",
      description: "Brigadely and SeamlessHR compared for Nigerian businesses: PAYE and pension, supplier payments, HR features, price and the size of team each one suits.",
    },
  },
  {
    title: "Brigadely vs Lenco",
    slug: "brigadely-vs-lenco",
    competitor: "Lenco",
    // Lenco's site blocks automated visits, so these facts come from search results for its own pages
    // (lenco.co/pricing, app.lenco.co/signup, blog.lenco.ng), some of them years old. No "checked on"
    // date is set, so the CMS won't publish this page until somebody has read lenco.co and added one.
    intro:
      "Lenco is a business account: somewhere to hold your money and send it from. Brigadely works out what you owe your staff, the state and your suppliers, then pays it.",
    summary: "A business account to hold and send money, or a ledger that works out who is owed what and pays them.",
    checkedOn: null,
    sections: [
      {
        category: "Paying salaries",
        product: "payroll",
        heading: "Sending the money is the last step.",
        body: "Before a salary can be sent, somebody has to work it out. Brigadely does both.",
      },
      {
        category: "Everyday banking",
        heading: "An account is what Lenco does.",
        body: "If you are looking for a business account and cards, compare it with your bank.",
      },
    ],
    rows: [
      { category: "Paying salaries", criterion: "Working out pay and deductions", ...OURS.calculation, other: "TODO(selim): check on lenco.co." },
      { category: "Paying salaries", criterion: "Paying everyone at once", ...OURS.oneApproval, other: "Bulk transfers from an uploaded list. TODO(selim): check the current limit.", otherMark: "yes" },
      { category: "Paying salaries", criterion: "PAYE and pension", ...OURS.statutory, other: "TODO(selim): check on lenco.co." },
      { category: "Everyday banking", criterion: "Business account", brigadely: "A dedicated account number to fund your wallet.", brigadelyMark: "partly", other: "A free business account with no minimum balance. TODO(selim): check.", otherMark: "yes" },
      { category: "Everyday banking", criterion: "Company cards", ...NOT_OURS, other: "Cards for different teams. TODO(selim): check.", otherMark: "yes" },
    ],
    bestForBrigadely: "Businesses with staff to pay, PAYE and pension to file, and suppliers waiting.",
    bestForOther: "Businesses that mainly need an account to hold money, send transfers and give people cards.",
    faqs: [STAFF_LIST_FAQ, PLANS_FAQ],
    meta: {
      title: "Brigadely vs Lenco: Payroll or a Business Account?",
      description: "Brigadely and Lenco compared for Nigerian businesses: working out and paying salaries, PAYE and pension, business accounts and who each one suits.",
    },
  },
  {
    title: "Brigadely vs Duplo",
    slug: "brigadely-vs-duplo",
    competitor: "Duplo",
    // tryduplo.com: the home page, /pricing, /expense-management, /reimbursements, /bulk-payments and /tax-management.
    intro:
      "Both help a finance team control what goes out. Duplo is strongest on business payments, at home and abroad. Brigadely starts with your staff, and what has to be deducted, remitted and filed for them.",
    summary: "Both control what goes out. One is strongest on payments across borders, the other on staff and statutory.",
    checkedOn: READ_ON,
    sections: [
      {
        category: "Paying staff",
        product: "payroll",
        heading: "A salary is more than a transfer.",
        body: "Duplo can pay a list of people at once. Brigadely works out the list: gross, deductions, net, payslip.",
      },
      {
        category: "Suppliers and claims",
        product: "vendor-payments",
        heading: "Close on suppliers and claims.",
        body: "Both take requests through approval, record withholding tax and pay staff back.",
      },
      {
        category: "Across borders",
        heading: "Duplo reaches further.",
        body: "If most of your payments leave the country, or you need e-invoicing, it does more.",
      },
      { category: "Price", heading: "Know the cost before the demo.", body: null },
    ],
    rows: [
      { category: "Paying staff", criterion: "Working out pay and deductions", ...OURS.calculation, other: NOT_LISTED },
      { category: "Paying staff", criterion: "Paying everyone at once", ...OURS.oneApproval, other: "Up to 500 people at a time, from a list you upload.", otherMark: "yes" },
      { category: "Paying staff", criterion: "PAYE and pension", ...OURS.statutory, other: "Tax reports to help you file. PAYE and pension remittance aren't listed." },
      { category: "Suppliers and claims", criterion: "Withholding tax", brigadely: "Taken off and recorded on each supplier payment.", brigadelyMark: "yes", other: "On every plan.", otherMark: "yes" },
      { category: "Suppliers and claims", criterion: "Staff expense claims", ...OURS.claims, other: "Sent in with a receipt, approved and paid back.", otherMark: "yes" },
      { category: "Suppliers and claims", criterion: "Invoices checked against the order", brigadely: "And against the delivery, before anyone approves them.", brigadelyMark: "yes", other: NOT_LISTED },
      { category: "Across borders", criterion: "Paying people abroad", brigadely: "Contractors can be paid in USDC.", brigadelyMark: "partly", other: "More than 80 currencies in over 160 countries.", otherMark: "yes" },
      { category: "Across borders", criterion: "E-invoicing for the NRS", ...NOT_OURS, other: "Issues and manages NRS-compliant invoices.", otherMark: "yes" },
      { category: "Price", criterion: "What it costs", brigadely: OUR_PRICE, other: "No prices on its pricing page." },
      { category: "Price", criterion: "Trying it first", brigadely: "30 days free.", other: "By signing up or booking a demo." },
    ],
    bestForBrigadely: "Businesses where staff are the biggest cost, and payroll, PAYE and pension need to be right every month.",
    bestForOther: "Finance teams that send a lot of business payments, often abroad, and already have payroll covered.",
    faqs: [STAFF_LIST_FAQ, PLANS_FAQ],
    meta: {
      title: "Brigadely vs Duplo: Payroll, Payments and Price",
      description: "Brigadely and Duplo compared for Nigerian businesses: salaries, PAYE and pension, supplier payments, claims, paying abroad and who each one suits.",
    },
  },
  {
    title: "Brigadely vs Aster BI",
    slug: "brigadely-vs-asterbi",
    competitor: "Aster BI",
    // asterbi.com: the home page and /solutions/invoices, /expenses, /taxes and /analytics; app.asterbi.com/pricing.
    intro:
      "These two do different jobs. Aster BI looks after the money coming in: invoices, VAT and the books. Brigadely looks after the money going out: salaries, remittances and suppliers.",
    summary: "One looks after what customers owe you. The other looks after everyone you owe.",
    checkedOn: READ_ON,
    sections: [
      {
        category: "Money going out",
        product: "payroll",
        heading: "Brigadely pays. It doesn't only record.",
        body: "Approve a payroll run or an invoice and the money moves, with the deduction and the record made for you.",
      },
      {
        category: "Money coming in",
        heading: "Aster BI sends the invoices.",
        body: "For billing customers, VAT schedules and financial statements, it is the one to look at.",
      },
      { category: "Price", heading: "Priced for different things.", body: "Aster BI charges for each user. Brigadely charges by the size of the team you pay." },
    ],
    rows: [
      { category: "Money going out", criterion: "Salaries and payslips", brigadely: "Worked out, paid and sent on every run.", brigadelyMark: "yes", other: NOT_LISTED },
      { category: "Money going out", criterion: "PAYE and pension", ...OURS.statutory, other: NOT_LISTED },
      { category: "Money going out", criterion: "Paying suppliers", ...OURS.suppliers, other: "Keeps records of vendors and expenses. Paying them isn't listed." },
      { category: "Money coming in", criterion: "Invoices to customers", ...NOT_OURS, other: "Unlimited, by email and WhatsApp, with payment links.", otherMark: "yes" },
      { category: "Money coming in", criterion: "VAT and withholding tax reports", brigadely: "Withholding tax recorded on each supplier payment.", brigadelyMark: "partly", other: "Both, laid out for TaxPro Max, on its paid plans.", otherMark: "yes" },
      { category: "Money coming in", criterion: "Financial statements", ...NOT_OURS, other: "On the Premium plan.", otherMark: "yes" },
      { category: "Price", criterion: "What it costs", brigadely: OUR_PRICE, other: "Free for one user. Paid plans are about ₦108,000 or ₦216,000 a user, paid yearly." },
      { category: "Price", criterion: "Trying it first", brigadely: "30 days free.", other: "A free plan, and 14 days free on the paid ones." },
    ],
    bestForBrigadely: "Businesses with staff, suppliers and contractors to pay, and PAYE and pension to file.",
    bestForOther: "Businesses and professional firms that mainly need to bill clients, track expenses and keep their books.",
    faqs: [
      { question: "Could we use both?", answer: "Yes. Aster BI covers what customers owe you, and Brigadely covers what you pay out." },
      STAFF_LIST_FAQ,
      PLANS_FAQ,
    ],
    meta: {
      title: "Brigadely vs Aster BI: Paying Out or Billing?",
      description: "Brigadely and Aster BI compared for Nigerian businesses: salaries, PAYE and pension, supplier payments, customer invoices, VAT reports and price.",
    },
  },
];

const payload = await getPayload({ config });
const result: Record<"Drafts created" | "Drafts filled in" | "Already there, left alone", string[]> = {
  "Drafts created": [],
  "Drafts filled in": [],
  "Already there, left alone": [],
};
for (const draft of DRAFTS) {
  const { docs } = await payload.find({ collection: "comparisons", where: { slug: { equals: draft.slug } }, limit: 1, depth: 0 });
  const existing = docs[0];
  if (!existing) {
    await payload.create({ collection: "comparisons", data: { ...draft, status: "draft" } });
    result["Drafts created"].push(draft.title);
  } else if (existing.status === "draft" && existing.intro.startsWith("TODO(selim)")) {
    await payload.update({ collection: "comparisons", id: existing.id, data: draft });
    result["Drafts filled in"].push(draft.title);
  } else {
    result["Already there, left alone"].push(draft.title);
  }
}

for (const [what, titles] of Object.entries(result)) if (titles.length > 0) console.log(`${what}: ${titles.join(", ")}`);
console.log("Nothing was published. Read and publish them in /admin → Website pages → Switch to Brigadely.");
process.exit(0);
