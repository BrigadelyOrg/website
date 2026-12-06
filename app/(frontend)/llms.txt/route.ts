import { COMING_2027_REMITTANCES, LIVE_REMITTANCES } from "@/content/capabilities";
import { FEATURE_PAGES } from "@/content/featurePages";
import { FEATURE_NAV, FEATURE_SLUGS } from "@/content/navigation";
import { getPublishedPosts } from "@/lib/blog/queries";
import { getGlossaryDefinitions } from "@/lib/glossary/queries";
import { getComparisonCards } from "@/lib/pages/queries";
import { SITE_SUMMARY, SITE_URL, TRIAL_LABEL } from "@/lib/site";

// /llms.txt (https://llmstxt.org): a Markdown index of the site for AI
// assistants. Built per request from cached CMS data, like sitemap.xml, so new
// glossary terms and articles are listed without a rebuild.
export const dynamic = "force-dynamic";

// Descriptions match the pages' own metadata. Statutory facts come from
// content/capabilities.ts (what is live, and what comes in 2027).
const SUMMARY = SITE_SUMMARY;
const DETAILS =
  `Brigadely is live in Nigeria. On every payroll run it calculates, deducts, remits and files ${LIVE_REMITTANCES}; ${COMING_2027_REMITTANCES} are coming in 2027. The glossary below explains, in plain English, the Nigerian payroll, tax, compliance, cross-border payment and finance terms behind those obligations; each entry links to a full page with worked examples and FAQs.`;

type Entry = { title: string; url: string; note?: string };

function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function listItem({ title, url, note }: Entry): string {
  const label = oneLine(title).replace(/[[\]]/g, "\\$&");
  return note ? `- [${label}](${url}): ${oneLine(note)}` : `- [${label}](${url})`;
}

/** An H2 section of links, or nothing when there are no links. */
function section(heading: string, entries: Entry[]): string[] {
  return entries.length > 0 ? [`## ${heading}`, "", ...entries.map(listItem), ""] : [];
}

/** If the database is unreachable, still describe the site rather than fail. */
async function orEmpty<T>(label: string, load: () => Promise<T[]>): Promise<T[]> {
  try {
    return await load();
  } catch (error) {
    console.error(`llms.txt: could not load ${label}`, error);
    return [];
  }
}

export async function GET(): Promise<Response> {
  const [terms, posts, comparisons] = await Promise.all([
    orEmpty("glossary terms", getGlossaryDefinitions),
    orEmpty("blog posts", getPublishedPosts),
    orEmpty("competitor pages", getComparisonCards),
  ]);

  const lines = [
    "# Brigadely",
    "",
    `> ${SUMMARY}`,
    "",
    DETAILS,
    "",
    ...section("Pages", [
      { title: "Home", url: SITE_URL, note: SUMMARY },
      {
        title: "Pricing",
        url: `${SITE_URL}/pricing`,
        note: `Starter, Growth and Scale plans in naira, by team size, with every fee listed and a ${TRIAL_LABEL}.`,
      },
      {
        title: "Glossary",
        url: `${SITE_URL}/glossary`,
        note: "Plain-English definitions of the payroll, tax and compliance terms Nigerian businesses deal with.",
      },
      {
        title: "Blog",
        url: `${SITE_URL}/blog`,
        note: "Guides, compliance updates, and financial operations insights for Nigerian businesses.",
      },
    ]),
    ...section(
      "Product",
      FEATURE_SLUGS.map((slug) => ({
        title: FEATURE_NAV[slug].name,
        url: `${SITE_URL}/${slug}`,
        note: FEATURE_PAGES[slug].metaDescription,
      })),
    ),
    ...section("Switch to Brigadely", [
      { title: "Switch to Brigadely", url: `${SITE_URL}/switch`, note: "How Brigadely compares with doing it yourself and with other providers." },
      ...comparisons.map((page) => ({ title: page.title, url: `${SITE_URL}/switch/${page.slug}`, note: page.summary })),
    ]),
    ...section(
      "Glossary",
      terms.map((term) => ({
        title: term.term,
        url: `${SITE_URL}/glossary/${term.slug}`,
        note: term.shortDefinition,
      })),
    ),
    ...section(
      "Blog",
      posts.map((post) => ({ title: post.title, url: `${SITE_URL}/blog/${post.slug}` })),
    ),
    ...section("Optional", [
      { title: "Privacy policy", url: `${SITE_URL}/privacy` },
      { title: "Terms of service", url: `${SITE_URL}/terms` },
    ]),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
