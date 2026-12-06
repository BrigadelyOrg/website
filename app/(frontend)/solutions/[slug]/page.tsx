import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import Cta from "@/components/cta/Cta";
import FeatureFaqs from "@/components/features/FeatureFaqs";
import { EYEBROW, FOCUS_RING, H2 } from "@/components/features/shared";
import Emphasis from "@/components/pages/Emphasis";
import PreviewBanner from "@/components/pages/PreviewBanner";
import { TRUSTED_COMPANIES, TRUSTED_HEADING } from "@/content/customers";
import { FEATURE_NAV, type FeatureSlug } from "@/content/navigation";
import { buildMetadata, ROBOTS_NOINDEX } from "@/lib/metadata";
import { getSolution } from "@/lib/pages/queries";
import { findRedirect } from "@/lib/redirects";
import { SIGNUP_URL, TRIAL_CTA } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/payload-types";

// Rendered per request from cached queries (drafts only in preview for signed-in CMS users).
export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { isEnabled: preview } = await draftMode();
  const page = await getSolution(slug, preview);
  if (!page) return { title: "Page not found", robots: ROBOTS_NOINDEX };
  return buildMetadata({
    path: `/solutions/${page.slug}`,
    title: page.meta?.title || page.title,
    absoluteTitle: Boolean(page.meta?.title),
    description: page.meta?.description || page.hero.body,
    noindex: page.status !== "published",
  });
}

/** A case study's quote, only if it is published and the customer approved it. */
function approvedQuote(proof: number | CaseStudy | null | undefined): CaseStudy | null {
  return typeof proof === "object" && proof && proof.status === "published" && proof.approved ? proof : null;
}

export default async function SolutionPage({ params }: PageProps) {
  const { slug } = await params;
  const { isEnabled: preview } = await draftMode();
  const page = await getSolution(slug, preview);
  if (!page) {
    const destination = await findRedirect(`/solutions/${slug}`);
    if (destination) permanentRedirect(destination);
    notFound();
  }

  const path = `/solutions/${page.slug}`;
  const quote = approvedQuote(page.proof);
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

      {/* 1. Problem-led hero */}
      <section className="bg-[#F4EFE4] px-6 pb-20 pt-32 lg:pt-40">
        <div className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="font-sans text-sm text-gray-600">
            <Link href="/" className={cn("rounded-sm hover:text-primary-dark", FOCUS_RING)}>Home</Link>
            <span aria-hidden="true" className="mx-2">›</span>
            <span aria-current="page" className="text-[#111111]">{page.title}</span>
          </nav>
          {page.hero.eyebrow && <p className={cn(EYEBROW, "mt-10 text-primary-dark")}>{page.hero.eyebrow}</p>}
          <h1 className="mt-5 text-balance font-sans text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#111111] md:text-6xl">
            <Emphasis text={page.hero.heading} emphasis={page.hero.emphasis} />
          </h1>
          <p className="mt-6 max-w-2xl font-sans text-lg leading-relaxed text-gray-600">{page.hero.body}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={cn("rounded-full bg-primary px-7 py-4 font-sans text-sm font-semibold text-white hover:bg-primary-dark", FOCUS_RING)}>
              {TRIAL_CTA}
            </Link>
            <Link href="/book-a-demo" className={cn("rounded-full border border-[#111111]/20 px-7 py-4 font-sans text-sm font-semibold text-[#111111] hover:border-[#111111]/50", FOCUS_RING)}>
              Book a demo
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Confirmed customer logos only */}
      <div className="border-b border-gray-100 px-6 py-10">
        <p className="text-center font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-gray-600">{TRUSTED_HEADING}</p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {TRUSTED_COMPANIES.map((company) => (
            <li key={company.name}>
              <Image src={company.src} alt={company.alt} width={company.width} height={company.height} sizes="160px" className="h-8 w-auto object-contain opacity-60 grayscale" />
            </li>
          ))}
        </ul>
      </div>

      {/* 3. The problems */}
      {(page.problems?.length ?? 0) > 0 && (
        <section aria-labelledby="problems-heading" className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <h2 id="problems-heading" className={cn(H2, "max-w-2xl text-[#111111]")}>
              What gets in the <span className="text-primary">way.</span>
            </h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {page.problems!.map((problem) => (
                <li key={problem.id ?? problem.title} className="rounded-3xl border border-gray-200 p-7">
                  <h3 className="font-sans text-lg font-bold text-[#111111]">{problem.title}</h3>
                  <p className="mt-3 font-sans text-[15px] leading-relaxed text-gray-600">{problem.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 4. How Brigadely helps, each tied to its product page */}
      {(page.helps?.length ?? 0) > 0 && (
        <section aria-labelledby="helps-heading" className="bg-[#F4EFE4] px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <h2 id="helps-heading" className={cn(H2, "max-w-2xl text-[#111111]")}>
              How Brigadely <span className="text-primary">helps.</span>
            </h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              {page.helps!.map((item) => {
                const product = item.product ? FEATURE_NAV[item.product as FeatureSlug] : null;
                return (
                  <li key={item.id ?? item.title} className="flex flex-col rounded-3xl bg-white p-7">
                    <h3 className="font-sans text-lg font-bold text-[#111111]">{item.title}</h3>
                    <p className="mt-3 flex-1 font-sans text-[15px] leading-relaxed text-gray-600">{item.body}</p>
                    {product && (
                      <Link href={product.href} className={cn("mt-5 inline-flex items-center gap-1.5 self-start rounded-sm font-sans text-sm font-semibold text-primary hover:underline", FOCUS_RING)}>
                        See {product.name} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* 5. Proof: a real, approved customer quote, or nothing */}
      {quote && (
        <section aria-label="Customer quote" className="px-6 py-20">
          <figure className="mx-auto max-w-3xl text-center">
            <blockquote className="font-sans text-2xl font-semibold leading-snug text-[#111111]">&ldquo;{quote.quote}&rdquo;</blockquote>
            <figcaption className="mt-6 font-sans text-sm text-gray-600">
              <span className="font-semibold text-[#111111]">{quote.quoteAuthor}</span>
              {[quote.quoteRole, quote.customer].filter(Boolean).map((part) => `, ${part}`).join("")}
            </figcaption>
          </figure>
        </section>
      )}

      {/* 6. FAQ */}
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

      {/* 7. Closing call to action */}
      <div className="px-6 pb-24">
        <Cta
          stage={page.cta?.stage ?? "decision"}
          heading={page.cta?.heading}
          body={page.cta?.body}
          placement="solution-end"
          className="mx-auto max-w-6xl"
        />
      </div>
    </main>
  );
}
