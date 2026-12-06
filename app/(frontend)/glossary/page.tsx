import type { Metadata } from "next";

import { JsonLd } from "@/components/JsonLd";
import GlossaryDirectory from "@/components/glossary/GlossaryDirectory";
import { getGlossaryIndex } from "@/lib/glossary/queries";
import { GLOSSARY_SET_NAME } from "@/lib/glossary/schema";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

// Rendered per request from cached queries, so `next build` never needs the
// database. Publishing in /admin expires the cache straight away.
export const dynamic = "force-dynamic";

const TITLE = "Nigerian Payroll, Tax & Finance Glossary";
const DESCRIPTION =
  "Plain-English definitions of the payroll, tax and compliance terms Nigerian businesses deal with, from PAYE and pension to NHF, NSITF, ITF and withholding tax.";
const GLOSSARY_URL = `${SITE_URL}/glossary`;

export const metadata: Metadata = buildMetadata({ path: "/glossary", title: TITLE, description: DESCRIPTION });

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function GlossaryPage({ searchParams }: PageProps) {
  const [terms, params] = await Promise.all([getGlossaryIndex(), searchParams]);
  // ?q= comes from the quick search on term pages.
  const query = typeof params.q === "string" ? params.q.slice(0, 100) : "";

  const termSetSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": GLOSSARY_URL,
    name: GLOSSARY_SET_NAME,
    description: DESCRIPTION,
    url: GLOSSARY_URL,
    hasDefinedTerm: terms.map((entry) => ({
      "@type": "DefinedTerm",
      name: entry.term,
      url: `${GLOSSARY_URL}/${entry.slug}`,
    })),
  };

  return (
    <main>
      <JsonLd data={termSetSchema} />

      <GlossaryDirectory terms={terms} initialQuery={query}>
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-primary-dark">Glossary</p>
        <h1 className="mx-auto mt-6 max-w-4xl text-balance font-sans text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#111111] sm:text-5xl md:text-6xl">
          Nigerian Payroll, Tax &amp; Finance <span className="text-primary">Glossary.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-3xl font-sans text-base leading-relaxed text-gray-600 md:text-lg">
          {DESCRIPTION}
        </p>
      </GlossaryDirectory>
    </main>
  );
}
