/**
 * Reads and checks the article drafts in scripts/blog-drafts/posts. Each file
 * is <slug>.md: a JSON header between two lines of "---", then the article in
 * Markdown (## for section headings, tables, lists and links allowed).
 *
 * The posts folder is not committed (.gitignore): the repository is public,
 * and unpublished articles would otherwise be readable there before they go live.
 */
import fs from "node:fs";
import path from "node:path";

import { PILLARS } from "../../content/pillars";
import { iconFor } from "./cover";

export const DRAFTS_DIR = path.join(process.cwd(), "scripts", "blog-drafts", "posts");

/** Blog categories; the seed creates any that don't exist yet. */
export const CATEGORIES = ["Payroll", "Statutory Compliance", "Payables", "Expense Management", "Contractor Payments", "Financial Operations"] as const;

export type Draft = {
  file: string;
  title: string;
  slug: string;
  excerpt: string;
  category: (typeof CATEGORIES)[number];
  pillar: string;
  buyerIntent?: boolean;
  /** The main search phrase first. */
  keywords: string[];
  metaTitle: string;
  metaDescription: string;
  faqs?: { question: string; answer: string }[];
  /** A lucide-react icon name for the cover, e.g. "PiggyBank". */
  icon: string;
  /** For the editor: what to confirm before publishing. Not shown on the site. */
  reviewNotes?: string[];
  body: string;
  words: number;
};

/** Pages a draft may link to: only pages that are live today (a link to another draft would 404 until it is published). */
const LIVE_PAGES = new Set([
  "/", "/payroll", "/statutory-compliance", "/vendor-payments", "/expense-management", "/contractor-payments", "/asset-management",
  "/pricing", "/book-a-demo", "/switch", "/switch/brigadely-vs-excel", "/tools", "/tools/paye-calculator", "/tools/employee-cost-calculator",
  "/glossary", "/blog",
  "/solutions/accounting-firms", "/solutions/healthcare", "/solutions/finance-teams", "/solutions/founders", "/solutions/hr-teams", "/solutions/schools",
  "/blog/payroll-reconciliation-how-to-prove-every-naira-before-and-after-payday",
  "/blog/the-true-cost-of-employing-someone-in-nigeria",
  "/blog/three-way-match-how-to-stop-paying-invoices-you-shouldn-t",
  "/blog/5-signs-your-business-has-outgrown-manual-expense-tracking",
  "/blog/payroll-compliance-nigeria-2026",
  "/blog/how-to-automate-paye-pension-and-statutory-remittances-in-nigeria",
  ...[
    "paye", "contributory-pension", "nhf", "nsitf", "itf", "withholding-tax", "tax-clearance-certificate", "lirs", "nrs-vs-sirs", "fct-irs",
    "pfa-rsa-pin", "group-life-insurance", "annual-paye-returns-form-h1", "consolidated-relief-allowance", "gross-pay-vs-net-pay",
    "basic-housing-transport-allowances", "13th-month-salary", "prorated-salary", "severance-pay", "off-cycle-payroll",
    "independent-contractor-vs-employee", "usdc-settlement", "domiciliary-account", "fx-spread", "contractor-invoice-sow",
    "operating-ledger-vs-accounting-software", "expense-reimbursement", "three-way-matching", "fixed-asset-depreciation", "audit-trail",
  ].map((slug) => `/glossary/${slug}`),
]);

/** Filler, hype and punctuation the house style rules out. */
const BANNED: [RegExp, string][] = [
  [/[—–]/, "an em or en dash (use a comma, colon, brackets or 'to')"],
  [/\bin today's\b|fast-paced|ever-changing|ever-evolving/i, "a stock opener"],
  [/game[- ]changer|cutting[- ]edge|revolutioni[sz]|next[- ]level|world[- ]class|best[- ]in[- ]class/i, "hype"],
  [/\bseamless(ly)?\b|\bunlock(s|ing)?\b|\bleverag(e|es|ing)\b|\bdelve\b|\brobust\b|\bempower|\bstreamlin|\bunleash|\belevate\b|\bholistic\b|\bsynerg|\bmyriad\b|\btapestry\b|\blandscape\b/i, "filler"],
  [/in conclusion|look no further|without further ado|it's worth noting|it is important to note|at the end of the day/i, "a filler phrase"],
  [/\bnavigat(e|ing) the (complex|maze|world)/i, "a cliché"],
];

const countWords = (text: string) => (text.match(/[A-Za-z0-9₦][\w₦,.'%-]*/g) ?? []).length;

function parse(file: string): { draft?: Draft; problems: string[] } {
  const raw = fs.readFileSync(file, "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { problems: ["no JSON header between --- lines"] };
  let header: Omit<Draft, "file" | "body" | "words">;
  try {
    header = JSON.parse(match[1]);
  } catch (error) {
    return { problems: [`header is not valid JSON: ${(error as Error).message}`] };
  }
  const body = match[2].trim();
  return { draft: { ...header, file, body, words: countWords(body) }, problems: [] };
}

function check(draft: Draft): string[] {
  const problems: string[] = [];
  const need = (ok: unknown, message: string) => !ok && problems.push(message);
  need(path.basename(draft.file) === `${draft.slug}.md`, `file name should be ${draft.slug}.md`);
  need(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(draft.slug ?? ""), "slug must be lower-case words joined by hyphens");
  need(draft.title && draft.title.length <= 90, "title missing or over 90 characters");
  need(draft.excerpt && draft.excerpt.length <= 260, "excerpt missing or over 260 characters");
  need(CATEGORIES.includes(draft.category), `category must be one of: ${CATEGORIES.join(", ")}`);
  need(PILLARS.some((p) => p.value === draft.pillar), "unknown pillar (content/pillars.ts)");
  need(Array.isArray(draft.keywords) && draft.keywords.length >= 1 && draft.keywords.length <= 8, "1 to 8 keywords");
  for (const keyword of draft.keywords ?? []) need(keyword.length <= 60, `keyword over 60 characters: ${keyword}`);
  need(draft.metaTitle && draft.metaTitle.length <= 60, `meta title missing or over 60 characters (${draft.metaTitle?.length})`);
  need(draft.metaDescription && draft.metaDescription.length >= 110 && draft.metaDescription.length <= 160, `meta description should be 110 to 160 characters (${draft.metaDescription?.length})`);
  need(iconFor(draft.icon ?? ""), `unknown lucide icon: ${draft.icon}`);
  need(!draft.faqs || draft.faqs.length <= 5, "at most 5 FAQs");
  need(!/^# /m.test(draft.body), "no # headings: the title is the page's only h1");
  need((draft.body.match(/^## /gm) ?? []).length >= 3, "at least three ## sections (they make the table of contents)");
  need(draft.words >= 900 && draft.words <= 2600, `body should be 900 to 2,600 words (${draft.words})`);

  const text = [draft.title, draft.excerpt, draft.metaTitle, draft.metaDescription, draft.body, ...(draft.faqs ?? []).flatMap((f) => [f.question, f.answer])].join("\n");
  for (const [pattern, what] of BANNED) {
    const found = text.match(pattern);
    if (found) problems.push(`${what}: "${found[0]}"`);
  }
  for (const found of text.matchAll(/\bFIRS\b/g)) {
    const before = text.slice(Math.max(0, (found.index ?? 0) - 12), found.index);
    if (!/formerly (the )?$/i.test(before)) problems.push('"FIRS" is now the Nigeria Revenue Service (NRS); write "(formerly FIRS)" if needed');
  }
  for (const [, url] of draft.body.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (url.startsWith("/")) need(LIVE_PAGES.has(url.split("#")[0]), `link to a page that isn't live: ${url}`);
    else need(url.startsWith("https://"), `outside links must use https: ${url}`);
  }
  const primary = (draft.keywords?.[0] ?? "").toLowerCase();
  const opening = draft.body.split(/\s+/).slice(0, 160).join(" ").toLowerCase();
  const words = primary.split(" ").filter((w) => w.length > 3);
  if (primary && !words.every((w) => opening.includes(w))) problems.push(`main keyword "${primary}" should appear in the opening paragraphs`);
  return problems;
}

/** Every draft in the folder (or just `only`), with any problems found, by file. */
export function loadDrafts(only?: string[]): { drafts: Draft[]; problems: Record<string, string[]> } {
  if (!fs.existsSync(DRAFTS_DIR)) return { drafts: [], problems: {} };
  const files = fs
    .readdirSync(DRAFTS_DIR)
    .filter((name) => name.endsWith(".md"))
    .filter((name) => !only || only.includes(name.replace(/\.md$/, "")))
    .sort()
    .map((name) => path.join(DRAFTS_DIR, name));
  const drafts: Draft[] = [];
  const problems: Record<string, string[]> = {};
  const slugs = new Set<string>();
  for (const file of files) {
    const parsed = parse(file);
    const found = parsed.draft ? [...parsed.problems, ...check(parsed.draft)] : parsed.problems;
    if (parsed.draft) {
      if (slugs.has(parsed.draft.slug)) found.push("duplicate slug");
      slugs.add(parsed.draft.slug);
      drafts.push(parsed.draft);
    }
    if (found.length > 0) problems[path.basename(file)] = found;
  }
  return { drafts, problems };
}
