import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound, permanentRedirect } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import Cta from "@/components/cta/Cta";
import FeatureFaqs from "@/components/features/FeatureFaqs";
import { EYEBROW, H2, ON_DARK_ACCENT } from "@/components/features/shared";
import CustomerQuote from "@/components/pages/CustomerQuote";
import PreviewBanner from "@/components/pages/PreviewBanner";
import ProductScreen from "@/components/pages/ProductScreen";
import {
  HelpsBlocks,
  HelpsGrid,
  IndustryHero,
  PartnerHero,
  ProblemsColumns,
  ProblemsList,
  TeamHero,
  type Help,
} from "@/components/pages/solutions/SolutionSections";
import WorkflowTabs from "@/components/pages/solutions/WorkflowTabs";
import { Backdrop, INK_BAND, TrustedLogos } from "@/components/pages/styles";
import { PRODUCT_ACCENT } from "@/content/categories";
import { ledgerRows } from "@/content/exampleLedger";
import { FEATURE_NAV, FEATURE_SLUGS, type FeatureSlug } from "@/content/navigation";
import { toImage } from "@/lib/blog/queries";
import { buildMetadata, ROBOTS_NOINDEX } from "@/lib/metadata";
import { getSolution } from "@/lib/pages/queries";
import { findRedirect } from "@/lib/redirects";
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
  // The hero photo's 1200 × 630 crop, when it has one, is the share image.
  const og = toImage(page.hero.image)?.og;
  return buildMetadata({
    path: `/solutions/${page.slug}`,
    title: page.meta?.title || page.title,
    absoluteTitle: Boolean(page.meta?.title),
    description: page.meta?.description || page.hero.body,
    image: og ? { url: og.url, width: og.width, height: og.height, alt: toImage(page.hero.image)?.alt ?? page.title } : undefined,
    noindex: page.status !== "published",
  });
}

/** A testimonial, only if it is published and the customer approved it. */
function approvedQuote(proof: number | CaseStudy | null | undefined): CaseStudy | null {
  return typeof proof === "object" && proof && proof.status === "published" && proof.approved ? proof : null;
}

const isFeatureSlug = (value: unknown): value is FeatureSlug => FEATURE_SLUGS.includes(value as FeatureSlug);

/**
 * An industry, team or partner page (Phase E of the SEO brief), problem-led.
 * The CMS picks one of three designs (`layout`):
 * - industry: photo hero with the ledger over it, numbered problems, and a
 *   dark band where each way Brigadely helps is a tab with its product's drawing;
 * - team: a wide dark photo hero, the problems in columns, and a large section
 *   for each way Brigadely helps;
 * - partner: a centred hero over a wide photo with the firm's clients, the
 *   problems in columns, and a dark grid of how Brigadely helps.
 * Every design then has an approved testimonial (or nothing), FAQs and the
 * closing call to action.
 */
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
  const layout = page.layout ?? "industry";
  const quote = approvedQuote(page.proof);
  const heroImage = toImage(page.hero.image);
  const problems = page.problems ?? [];
  const helps: Help[] = (page.helps ?? []).map((item) => ({
    id: item.id,
    title: item.title,
    body: item.body,
    label: item.label,
    product: isFeatureSlug(item.product) ? item.product : null,
    image: toImage(item.image),
  }));
  const products = [...new Set(helps.map((item) => item.product).filter((p): p is FeatureSlug => p !== null))];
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

      {/* 1. Hero */}
      {layout === "team" && <TeamHero title={page.title} hero={page.hero} image={heroImage} product={products[0] ?? null} />}
      {layout === "partner" && <PartnerHero title={page.title} hero={page.hero} image={heroImage} />}
      {layout === "industry" && <IndustryHero title={page.title} hero={page.hero} image={heroImage} products={products} />}

      {/* 2. Confirmed customer logos only */}
      <TrustedLogos className="border-b border-gray-100" />

      {/* 3. The problems */}
      {problems.length > 0 &&
        (layout === "industry" ? <ProblemsList problems={problems} /> : <ProblemsColumns problems={problems} />)}

      {/* 4. How Brigadely helps */}
      {helps.length > 0 && layout === "team" && <HelpsBlocks helps={helps} />}
      {helps.length > 0 && layout === "partner" && <HelpsGrid helps={helps} />}
      {helps.length > 0 && layout === "industry" && (
        <section aria-labelledby="helps-heading" className={cn("relative overflow-hidden px-6 py-24 md:py-28", INK_BAND)}>
          <Backdrop tone="dark" />
          <div className="relative mx-auto max-w-7xl">
            <p className={cn(EYEBROW, ON_DARK_ACCENT)}>How it works</p>
            <h2 id="helps-heading" className={cn(H2, "mt-5 max-w-2xl text-white")}>
              How Brigadely <span className={ON_DARK_ACCENT}>helps.</span>
            </h2>
            <div className="mt-14">
              <WorkflowTabs
                tabs={helps.map((item, index) => ({
                  key: item.id ?? `${index}`,
                  title: item.title,
                  body: item.body,
                  link: item.product ? { href: FEATURE_NAV[item.product].href, label: `See ${FEATURE_NAV[item.product].name}` } : null,
                  preview: <ProductScreen name={item.product ?? "ledger"} />,
                  accent: item.product ? PRODUCT_ACCENT[item.product] : undefined,
                  ledgerKey: item.product,
                }))}
                ledger={ledgerRows(products)}
              />
            </div>
          </div>
        </section>
      )}

      {/* 5. What our customers say about us: an approved testimonial, or nothing */}
      {quote && (
        <CustomerQuote
          quote={{ quote: quote.quote, author: quote.quoteAuthor, role: quote.quoteRole, customer: quote.customer, logo: toImage(quote.logo) }}
        />
      )}

      {/* 6. FAQ */}
      {faqs.length > 0 && (
        <section aria-labelledby="faq-heading" className="px-6 py-24 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className={cn(EYEBROW, "text-primary-dark")}>FAQ</p>
              <h2 id="faq-heading" className={cn(H2, "mt-5 text-[#0A0A0A]")}>
                Frequently asked <span className="text-primary">questions.</span>
              </h2>
            </div>
            <FeatureFaqs faqs={faqs} />
          </div>
        </section>
      )}

      {/* 7. Closing call to action */}
      <div className={cn("px-3 pb-6 lg:px-4", faqs.length === 0 && "pt-24")}>
        <Cta
          stage={page.cta?.stage ?? "decision"}
          heading={page.cta?.heading}
          body={page.cta?.body}
          placement="solution-end"
          tone="dark"
          className="mx-auto max-w-[88rem]"
        />
      </div>
    </main>
  );
}
