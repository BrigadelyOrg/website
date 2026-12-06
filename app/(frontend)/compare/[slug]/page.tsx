import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import Cta from "@/components/cta/Cta";
import FeatureFaqs from "@/components/features/FeatureFaqs";
import { DARK_BG, EYEBROW, FOCUS_RING, H2 } from "@/components/features/shared";
import PreviewBanner from "@/components/pages/PreviewBanner";
import { formatPostDate } from "@/lib/blog/format";
import { buildMetadata, ROBOTS_NOINDEX } from "@/lib/metadata";
import { getComparison } from "@/lib/pages/queries";
import { findRedirect } from "@/lib/redirects";
import { breadcrumbSchema } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { isEnabled: preview } = await draftMode();
  const page = await getComparison(slug, preview);
  if (!page) return { title: "Page not found", robots: ROBOTS_NOINDEX };
  return buildMetadata({
    path: `/compare/${page.slug}`,
    title: page.meta?.title || page.title,
    absoluteTitle: Boolean(page.meta?.title),
    description: page.meta?.description || page.intro,
    noindex: page.status !== "published",
  });
}

/**
 * A dated, factual comparison (Phase E of the SEO brief): the side-by-side
 * table, who each option is best for, FAQs and a closing call to action. The
 * "checked on" date is shown because facts about other products go out of date.
 */
export default async function ComparisonPage({ params }: PageProps) {
  const { slug } = await params;
  const { isEnabled: preview } = await draftMode();
  const page = await getComparison(slug, preview);
  if (!page) {
    const destination = await findRedirect(`/compare/${slug}`);
    if (destination) permanentRedirect(destination);
    notFound();
  }

  const path = `/compare/${page.slug}`;
  const rows = page.rows ?? [];
  const faqs = (page.faqs ?? []).map(({ question, answer }) => ({ question, answer }));
  const faqSchema = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      }
    : null;

  return (
    <main>
      {preview && <PreviewBanner path={path} draft={page.status !== "published"} />}
      <JsonLd data={breadcrumbSchema([{ name: page.title, path }])} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <section className="bg-[#F4EFE4] px-6 pb-20 pt-32 lg:pt-40">
        <div className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="font-sans text-sm text-gray-600">
            <Link href="/" className={cn("rounded-sm hover:text-primary-dark", FOCUS_RING)}>Home</Link>
            <span aria-hidden="true" className="mx-2">›</span>
            <span aria-current="page" className="text-[#111111]">{page.title}</span>
          </nav>
          <p className={cn(EYEBROW, "mt-10 text-primary-dark")}>Compare</p>
          <h1 className="mt-5 text-balance font-sans text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#111111] md:text-6xl">{page.title}</h1>
          <p className="mt-6 max-w-2xl font-sans text-lg leading-relaxed text-gray-600">{page.intro}</p>
          {page.checkedOn && (
            <p className="mt-6 font-sans text-sm text-gray-600">
              Checked on <time dateTime={page.checkedOn}>{formatPostDate(page.checkedOn)}</time>
            </p>
          )}
        </div>
      </section>

      {rows.length > 0 && (
        <section aria-labelledby="table-heading" className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <h2 id="table-heading" className={cn(H2, "max-w-2xl text-[#111111]")}>
              Side by <span className="text-primary">side.</span>
            </h2>
            <div className="mt-12 overflow-hidden rounded-3xl border border-gray-200">
              <table className="w-full text-left font-sans">
                <caption className="sr-only">
                  Brigadely compared with {page.competitor}
                </caption>
                <thead className={cn(DARK_BG, "text-white max-md:sr-only")}>
                  <tr>
                    {["", "Brigadely", page.competitor].map((label, i) => (
                      <th key={i} scope="col" className="px-6 py-4 text-[11px] font-bold uppercase tracking-[0.14em]">
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {rows.map((row) => (
                    <tr key={row.id ?? row.criterion} className="align-top max-md:block max-md:px-6 max-md:py-5">
                      <th scope="row" className="px-6 py-5 text-sm font-bold text-[#111111] max-md:block max-md:p-0 md:w-1/4">
                        {row.criterion}
                      </th>
                      <td className="px-6 py-5 text-sm leading-relaxed text-[#111111] max-md:mt-3 max-md:block max-md:p-0">
                        <span aria-hidden="true" className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-primary-dark md:hidden">Brigadely</span>
                        {row.brigadely}
                      </td>
                      <td className="px-6 py-5 text-sm leading-relaxed text-gray-600 max-md:mt-3 max-md:block max-md:p-0">
                        <span aria-hidden="true" className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-600 md:hidden">{page.competitor}</span>
                        {row.other}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {(page.bestForBrigadely || page.bestForOther) && (
        <section aria-labelledby="best-for-heading" className="bg-[#F4EFE4] px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <h2 id="best-for-heading" className={cn(H2, "max-w-2xl text-[#111111]")}>
              Who each is best <span className="text-primary">for.</span>
            </h2>
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {page.bestForBrigadely && (
                <div className="rounded-3xl bg-white p-8">
                  <h3 className="font-sans text-lg font-bold text-[#111111]">Brigadely</h3>
                  <p className="mt-3 whitespace-pre-line font-sans text-[15px] leading-relaxed text-gray-600">{page.bestForBrigadely}</p>
                </div>
              )}
              {page.bestForOther && (
                <div className="rounded-3xl bg-white p-8">
                  <h3 className="font-sans text-lg font-bold text-[#111111]">{page.competitor}</h3>
                  <p className="mt-3 whitespace-pre-line font-sans text-[15px] leading-relaxed text-gray-600">{page.bestForOther}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section aria-labelledby="faq-heading" className="px-6 py-24">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <p className={cn(EYEBROW, "text-primary-dark")}>FAQ</p>
              <h2 id="faq-heading" className={cn(H2, "mt-5 text-[#111111]")}>
                Frequently asked <span className="text-primary">questions.</span>
              </h2>
            </div>
            <FeatureFaqs faqs={faqs} />
          </div>
        </section>
      )}

      <div className="px-6 py-24">
        <Cta stage="decision" placement="compare-end" className="mx-auto max-w-6xl" />
      </div>
    </main>
  );
}
