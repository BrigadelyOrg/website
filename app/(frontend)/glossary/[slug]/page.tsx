import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import ArticleTableOfContents from "@/components/blog/ArticleTableOfContents";
import MobileTableOfContents from "@/components/blog/MobileTableOfContents";
import RichText from "@/components/blog/RichText";
import GlossaryCTA from "@/components/glossary/GlossaryCTA";
import GlossaryFeatureCallout from "@/components/glossary/GlossaryFeatureCallout";
import QuickSearch from "@/components/glossary/QuickSearch";
import { formatPostDate } from "@/lib/blog/format";
import { getContentSettings } from "@/lib/blog/settings";
import { glossaryCategoryLabel } from "@/lib/glossary/categories";
import { outlineOf, type OutlineEntry } from "@/lib/outline";
import { getGlossaryTerm } from "@/lib/glossary/queries";
import { GLOSSARY_SET_NAME } from "@/lib/glossary/schema";
import { TOOLS, toolIndexable } from "@/lib/tools";
import { GLOSSARY_TOOLS } from "@/content/glossaryTools";
import type { BlogImage } from "@/lib/blog/types";
import { buildMetadata, ROBOTS_NOINDEX } from "@/lib/metadata";
import { findRedirect } from "@/lib/redirects";
import { SITE_URL } from "@/lib/site";

// Rendered per request from cached queries, so `next build` never needs the
// database. Publishing in /admin expires the cache straight away.
export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const GLOSSARY_URL = `${SITE_URL}/glossary`;

/** Ids this page uses outside the content; content headings get other ones. */
const PAGE_IDS = [
  "top",
  "faqs",
  "faqs-heading",
  "related-terms-heading",
  "related-posts-heading",
  "glossary-cta-heading",
  "glossary-feature-callout-heading",
  "toc-heading",
  "glossary-quick-search",
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

// Quote blocks in a definition read as callouts: a tinted panel, not a pull quote.
const CALLOUTS = [
  "prose-blockquote:not-italic prose-blockquote:rounded-r-2xl prose-blockquote:border-l-4 prose-blockquote:border-primary",
  "prose-blockquote:bg-brand-mint/60 prose-blockquote:px-6 prose-blockquote:py-4",
  "prose-blockquote:text-base prose-blockquote:font-medium prose-blockquote:leading-relaxed prose-blockquote:text-[#0A0A0A]",
].join(" ");

/** The SEO image's 1200 × 630 crop when it has one, else the image as uploaded. */
function shareImage(image: BlogImage | null) {
  if (!image) return null;
  if (image.og) return { url: image.og.url, alt: image.alt, width: image.og.width, height: image.og.height };
  return {
    url: image.url,
    alt: image.alt,
    ...(image.width && image.height ? { width: image.width, height: image.height } : {}),
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const term = await getGlossaryTerm(slug);
  if (!term) {
    return { title: "Term not found", robots: ROBOTS_NOINDEX };
  }

  // An SEO title set in the CMS is used exactly as written; otherwise
  // "What is {term}?" gets " | Brigadely". The share image is the CMS's SEO
  // image, or the site's default.
  return buildMetadata({
    path: `/glossary/${term.slug}`,
    title: term.meta.title ?? `What is ${term.term}?`,
    absoluteTitle: Boolean(term.meta.title),
    description: term.meta.description ?? term.shortDefinition,
    image: shareImage(term.meta.image),
    type: "article",
    article: { publishedTime: term.createdAt, modifiedTime: term.updatedAt, section: "Glossary" },
  });
}

export default async function GlossaryTermPage({ params }: PageProps) {
  const { slug } = await params;
  const [term, settings] = await Promise.all([getGlossaryTerm(slug), getContentSettings()]);
  if (!term) {
    // A term whose slug changed, or a redirect added in /admin.
    const destination = await findRedirect(`/glossary/${slug}`);
    if (destination) permanentRedirect(destination);
    notFound();
  }

  const url = `${GLOSSARY_URL}/${term.slug}`;
  const category = glossaryCategoryLabel(term.category);
  const { entries, headingIds } = outlineOf(term.content, PAGE_IDS);
  const toc: OutlineEntry[] = term.faqs.length > 0 ? [...entries, { id: "faqs", title: "FAQs" }] : entries;
  const hasRelated = term.relatedTerms.length > 0 || term.relatedPosts.length > 0;
  // A calculator card for PAYE-related terms, once the calculator is live and reviewed.
  const toolSlug = GLOSSARY_TOOLS[term.slug];
  const tool = toolSlug ? (TOOLS.find((t) => t.slug === toolSlug && toolIndexable(t)) ?? null) : null;

  const definedTermSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    "@id": url,
    name: term.term,
    description: term.shortDefinition,
    url,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      "@id": GLOSSARY_URL,
      name: GLOSSARY_SET_NAME,
      url: GLOSSARY_URL,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Glossary", item: GLOSSARY_URL },
      { "@type": "ListItem", position: 3, name: term.term, item: url },
    ],
  };

  const faqSchema =
    term.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: term.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }
      : null;

  return (
    <main>
      <JsonLd data={definedTermSchema} />
      <JsonLd data={breadcrumbSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <div className="bg-white px-6 pb-24 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-sm">
                <li>
                  <Link
                    href="/"
                    className={`rounded-sm font-medium text-gray-500 transition-colors hover:text-primary-dark ${FOCUS_RING}`}
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-gray-300">
                  /
                </li>
                <li>
                  <Link
                    href="/glossary"
                    className={`rounded-sm font-medium text-gray-500 transition-colors hover:text-primary ${FOCUS_RING}`}
                  >
                    Glossary
                  </Link>
                </li>
                <li aria-hidden="true" className="text-gray-300">
                  /
                </li>
                <li aria-current="page" className="font-medium text-[#0A0A0A]">
                  {term.term}
                </li>
              </ol>
            </nav>
            <QuickSearch />
          </div>

          <div className="mt-10 flex gap-12 lg:mt-14 xl:gap-16">
            {/* The same card as blog articles: sections, the one being read highlighted, and the CMS button. */}
            {toc.length > 0 && (
              <aside className="sticky top-28 hidden w-64 shrink-0 self-start lg:block xl:w-72">
                <ArticleTableOfContents entries={toc} button={settings.tocButton} />
              </aside>
            )}

            <article className="min-w-0 max-w-3xl flex-1">
              <header>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-sm text-gray-500">
                  {category && (
                    <span className="rounded-full bg-brand-mint px-3 py-1 text-xs font-semibold text-primary-dark">
                      {category}
                    </span>
                  )}
                  <span>
                    Updated <time dateTime={term.updatedAt}>{formatPostDate(term.updatedAt)}</time>
                  </span>
                </div>
                <h1 className="mt-5 text-balance font-sans text-4xl font-bold leading-[1.12] tracking-[-0.01em] text-[#0A0A0A] md:text-5xl">
                  What is {term.term}?
                </h1>
                <p className="mt-6 font-sans text-lg font-semibold leading-relaxed text-[#0A0A0A] md:text-xl md:leading-relaxed">
                  {term.shortDefinition}
                </p>
                {term.whyItMatters && (
                  <div className="mt-6 rounded-2xl bg-[#F5F5F5] px-6 py-5">
                    <p className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-primary-dark">Why it matters in Nigeria</p>
                    <p className="mt-2 whitespace-pre-line font-sans text-[16px] leading-relaxed text-[#0A0A0A]">{term.whyItMatters}</p>
                  </div>
                )}
              </header>

              {toc.length > 0 && <MobileTableOfContents entries={toc} className="mt-8" />}

              <RichText data={term.content} headingIds={headingIds} className={`mt-10 ${CALLOUTS}`} />

              {term.example && (
                <section aria-labelledby="example-heading" className="mt-10 rounded-2xl border border-gray-200 p-6">
                  <h2 id="example-heading" className="font-sans text-lg font-bold text-[#0A0A0A]">Example</h2>
                  <p className="mt-2 whitespace-pre-line font-sans text-[16px] leading-relaxed text-gray-700">{term.example}</p>
                </section>
              )}
              {term.commonMistake && (
                <section aria-labelledby="mistake-heading" className="mt-6 rounded-2xl border-l-4 border-amber-400 bg-amber-50 px-6 py-5">
                  <h2 id="mistake-heading" className="font-sans text-lg font-bold text-[#0A0A0A]">Common mistake</h2>
                  <p className="mt-2 whitespace-pre-line font-sans text-[16px] leading-relaxed text-gray-800">{term.commonMistake}</p>
                </section>
              )}
              {tool && (
                <aside aria-label="Calculator" className="mt-10 flex flex-col gap-4 rounded-2xl bg-[#0A0A0A] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-sans text-base font-bold">{tool.name}</p>
                    <p className="mt-1 font-sans text-sm text-gray-300">{tool.description}</p>
                  </div>
                  <Link href={`/tools/${tool.slug}`} className={`shrink-0 rounded-lg bg-white px-5 py-2.5 font-sans text-[15px] font-semibold text-[#0A0A0A] hover:bg-gray-100 ${FOCUS_RING}`}>
                    Try it free
                  </Link>
                </aside>
              )}

              {/* The matching product page, if this term has one (content/glossaryFeatureMap.ts). */}
              <GlossaryFeatureCallout slug={term.slug} product={term.relatedProduct} className="mt-12" />

              {term.faqs.length > 0 && (
                <section
                  id="faqs"
                  aria-labelledby="faqs-heading"
                  className="mt-16 scroll-mt-28 border-t border-gray-200 pt-12"
                >
                  <h2
                    id="faqs-heading"
                    className="font-sans text-[1.75rem] font-extrabold leading-tight tracking-[-0.01em] text-[#0A0A0A]"
                  >
                    FAQs
                  </h2>
                  <div className="mt-6 divide-y divide-gray-200">
                    {term.faqs.map((faq) => (
                      <div key={faq.question} className="py-6">
                        <h3 className="font-sans text-lg font-bold leading-snug text-[#0A0A0A]">{faq.question}</h3>
                        <p className="mt-3 whitespace-pre-line font-sans text-[17px] leading-[1.8] text-gray-700">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {hasRelated && (
                <div className="mt-14 space-y-10 border-t border-gray-200 pt-12">
                  {term.relatedTerms.length > 0 && (
                    <section aria-labelledby="related-terms-heading">
                      <h2
                        id="related-terms-heading"
                        className="font-sans text-xs font-bold uppercase tracking-[0.08em] text-gray-500"
                      >
                        Related terms
                      </h2>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {term.relatedTerms.map((related) => (
                          <li key={related.slug}>
                            <Link
                              href={`/glossary/${related.slug}`}
                              className={`inline-flex rounded-full border border-gray-200 bg-white px-4 py-2 font-sans text-sm font-medium text-[#0A0A0A] transition-colors hover:border-primary hover:text-primary ${FOCUS_RING}`}
                            >
                              {related.term}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {term.relatedPosts.length > 0 && (
                    <section aria-labelledby="related-posts-heading">
                      <h2
                        id="related-posts-heading"
                        className="font-sans text-xs font-bold uppercase tracking-[0.08em] text-gray-500"
                      >
                        Related guides
                      </h2>
                      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                        {term.relatedPosts.map((post) => (
                          <li key={post.slug}>
                            <Link
                              href={`/blog/${post.slug}`}
                              className={`group flex h-full flex-col rounded-2xl border border-gray-200 p-5 transition hover:border-primary/40 hover:shadow-[0_8px_24px_-16px_rgba(17,17,17,0.25)] ${FOCUS_RING}`}
                            >
                              {post.categoryTitle && (
                                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-primary">
                                  {post.categoryTitle}
                                </span>
                              )}
                              <span className="mt-2 font-sans text-base font-bold leading-snug text-[#0A0A0A] transition-colors group-hover:text-primary">
                                {post.title}
                              </span>
                              <span className="mt-auto flex items-center justify-between pt-4 font-sans text-xs text-gray-500">
                                <time dateTime={post.publishedDate}>{formatPostDate(post.publishedDate)}</time>
                                <ArrowRight
                                  aria-hidden="true"
                                  className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                                />
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              )}

              <div className="mt-16">
                <GlossaryCTA term={term.term} />
              </div>

              <div className="mt-10 flex justify-center">
                {/* "#top" scrolls to the top of the page (HTML spec), smoothly via globals.css. */}
                <a
                  href="#top"
                  className={`rounded-full px-4 py-2 font-sans text-sm font-medium text-gray-500 transition-colors hover:text-[#0A0A0A] ${FOCUS_RING}`}
                >
                  <span aria-hidden="true">↑</span> Back to top
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </main>
  );
}
