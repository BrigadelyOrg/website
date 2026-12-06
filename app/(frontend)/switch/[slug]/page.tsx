import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import Cta from "@/components/cta/Cta";
import DemoLink from "@/components/cta/DemoLink";
import FeatureFaqs from "@/components/features/FeatureFaqs";
import { EYEBROW, FOCUS_RING, H2, ON_DARK_ACCENT, PANEL_WIDTH } from "@/components/features/shared";
import Emphasis from "@/components/pages/Emphasis";
import Photo from "@/components/pages/Photo";
import PreviewBanner from "@/components/pages/PreviewBanner";
import ProductScreen from "@/components/pages/ProductScreen";
import { Backdrop, BUTTON_PRIMARY, BUTTON_SECONDARY, GLASS_DARK, H1, INK_BAND, TrustedLogos } from "@/components/pages/styles";
import VersusCards from "@/components/pages/switch/VersusCards";
import VersusSection from "@/components/pages/switch/VersusSection";
import { SWITCH_NAV } from "@/content/navigation";
import { formatPostDate } from "@/lib/blog/format";
import { buildMetadata, ROBOTS_NOINDEX } from "@/lib/metadata";
import { getComparison, getComparisonCards } from "@/lib/pages/queries";
import { findRedirect } from "@/lib/redirects";
import { CONTACT_EMAIL, SIGNUP_URL, TRIAL_CTA } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";
import { cn } from "@/lib/utils";
import type { Comparison, Media } from "@/payload-types";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };
type Row = NonNullable<Comparison["rows"]>[number];

/** Rows without a category are shown under this heading. */
const UNCATEGORISED = "Side by side";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { isEnabled: preview } = await draftMode();
  const page = await getComparison(slug, preview);
  if (!page) return { title: "Page not found", robots: ROBOTS_NOINDEX };
  return buildMetadata({
    path: `/switch/${page.slug}`,
    title: page.meta?.title || page.title,
    absoluteTitle: Boolean(page.meta?.title),
    description: page.meta?.description || page.intro,
    noindex: page.status !== "published",
  });
}

const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/** The rows grouped by category, in the order each first appears, with the category's introduction if it has one. */
function groupRows({ rows, sections }: Comparison) {
  const categories = new Map<string, Row[]>();
  for (const row of rows ?? []) {
    const name = row.category?.trim() || UNCATEGORISED;
    categories.set(name, [...(categories.get(name) ?? []), row]);
  }
  return [...categories].map(([label, categoryRows]) => {
    const intro = sections?.find((section) => sameName(section.category, label));
    return { label, rows: categoryRows, heading: intro?.heading, body: intro?.body, product: intro?.product };
  });
}

/**
 * A competitor page: dated, factual, and fair about who the other option
 * suits. The two names and the product, a section per category with the facts
 * for each side, the verdict, FAQs and the other competitor pages. The
 * "checked on" date is shown because facts about other products go out of date.
 */
export default async function ComparisonPage({ params }: PageProps) {
  const { slug } = await params;
  const { isEnabled: preview } = await draftMode();
  const page = await getComparison(slug, preview);
  const path = `/switch/${slug}`;
  if (!page) {
    const destination = await findRedirect(path);
    if (destination) permanentRedirect(destination);
    notFound();
  }

  const logo = typeof page.logo === "object" ? (page.logo ?? null) : null;
  const categories = groupRows(page);
  const others = (await getComparisonCards()).filter((card) => card.slug !== page.slug);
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
      <JsonLd data={breadcrumbSchema([{ name: SWITCH_NAV.name, path: SWITCH_NAV.href }, { name: page.title, path }])} />
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-gray-100 px-6 pb-16 pt-28 lg:pb-20 lg:pt-36">
        <Backdrop />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb" className="font-sans text-sm text-gray-600">
              <Link href={SWITCH_NAV.href} className={cn("rounded-sm hover:text-ink", FOCUS_RING)}>{SWITCH_NAV.name}</Link>
              <span aria-hidden="true" className="mx-2">›</span>
              <span aria-current="page" className="text-ink">{page.title}</span>
            </nav>
            <h1 className={cn(H1, "mt-8")}>
              <Emphasis text={page.title} emphasis={page.title.startsWith("Brigadely") ? "Brigadely" : null} />
            </h1>
            <p className="mt-6 max-w-xl font-sans text-lg leading-[1.55] text-gray-700">{page.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={BUTTON_PRIMARY}>
                {TRIAL_CTA}
              </Link>
              <DemoLink className={BUTTON_SECONDARY} />
            </div>
          </div>
          <VersusHero competitor={page.competitor} logo={logo} screen={categories.find((category) => category.product)?.product ?? "payroll"} />
        </div>
      </section>

      {/* 2. Confirmed customer logos */}
      <TrustedLogos className="border-b border-gray-200" />

      {/* 3. A section per category, then when and how the facts were checked */}
      {categories.length > 0 && (
        <div className="py-10 md:py-12">
          {categories.map((category, index) => (
            <VersusSection key={category.label} id={`category-${index + 1}`} index={index} other={page.competitor} otherLogo={logo} {...category} />
          ))}
          {page.checkedOn && (
            <div className="px-6 pb-12">
              <p className="mx-auto max-w-7xl font-sans text-sm leading-6 text-gray-600">
                Facts checked on <time dateTime={page.checkedOn}>{formatPostDate(page.checkedOn)}</time>. Has something changed? Tell us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className={cn("rounded-sm text-ink underline underline-offset-4", FOCUS_RING)}>{CONTACT_EMAIL}</a> and we&apos;ll correct it.
              </p>
            </div>
          )}
        </div>
      )}

      {/* 4. Dark band: who each option suits */}
      {(page.bestForBrigadely || page.bestForOther) && (
        <section aria-labelledby="best-for-heading" className={cn("relative overflow-hidden px-6 py-24 md:py-28", INK_BAND)}>
          <Backdrop tone="dark" />
          <div className="relative mx-auto max-w-7xl">
            <p className={cn(EYEBROW, ON_DARK_ACCENT)}>The verdict</p>
            <h2 id="best-for-heading" className={cn(H2, "mt-5 max-w-2xl text-white")}>
              Which one <span className={ON_DARK_ACCENT}>fits.</span>
            </h2>
            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {page.bestForBrigadely && (
                <div className={cn(GLASS_DARK, "relative overflow-hidden p-8 md:p-10")}>
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-primary" />
                  <Image src="/img/logo1.png" alt="" width={1334} height={341} sizes="120px" className="h-7 w-auto brightness-0 invert" />
                  <h3 className="sr-only">Brigadely is best for</h3>
                  <p className="mt-4 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-white/60" aria-hidden="true">
                    Best for
                  </p>
                  <p className="mt-2 whitespace-pre-line font-sans text-lg leading-relaxed text-white">{page.bestForBrigadely}</p>
                </div>
              )}
              {page.bestForOther && (
                <div className={cn(GLASS_DARK, "p-8 md:p-10")}>
                  <p className="font-sans text-2xl font-bold tracking-[-0.01em] text-white" aria-hidden="true">
                    {page.competitor}
                  </p>
                  <h3 className="sr-only">{page.competitor} is best for</h3>
                  <p className="mt-4 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-white/60" aria-hidden="true">
                    Best for
                  </p>
                  <p className="mt-2 whitespace-pre-line font-sans text-lg leading-relaxed text-white/80">{page.bestForOther}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 5. FAQs */}
      {faqs.length > 0 && (
        <section aria-labelledby="faq-heading" className="px-6 py-24 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <p className={cn(EYEBROW, "text-primary-dark")}>FAQ</p>
              <h2 id="faq-heading" className={cn(H2, "mt-5 text-[#0A0A0A]")}>
                Frequently asked <span className="text-primary">questions.</span>
              </h2>
            </div>
            <FeatureFaqs faqs={faqs} />
          </div>
        </section>
      )}

      {/* 6. The other competitor pages */}
      {others.length > 0 && (
        <section aria-labelledby="others-heading" className="border-t border-gray-200 px-6 py-24 md:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 id="others-heading" className={cn(H2, "text-ink")}>
              More ways to <span className="text-primary">compare.</span>
            </h2>
            <div className="mt-12">
              <VersusCards pages={others} />
            </div>
          </div>
        </section>
      )}

      {/* 7. Closing call to action */}
      <div className={cn("px-3 pb-6 lg:px-4", faqs.length === 0 && others.length === 0 && "pt-24")}>
        <Cta stage="decision" tone="dark" placement="compare-end" lead="supplier" className={PANEL_WIDTH} />
      </div>
    </main>
  );
}

/**
 * The hero's picture: Brigadely's tall tile with the product in it, the other
 * option's beside it, and somebody whose working day it is (a model: no name).
 */
function VersusHero({ competitor, logo, screen }: { competitor: string; logo: Media | null; screen: "payroll" | NonNullable<NonNullable<Comparison["sections"]>[number]["product"]> }) {
  return (
    <div className="relative grid h-[22rem] grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-3 sm:h-[30rem] sm:gap-4">
      <div className="flex flex-col justify-between rounded-2xl bg-brand-900 p-4 sm:p-7">
        <Image src="/img/logo1.png" alt="" width={1334} height={341} sizes="160px" className="ml-1 mt-1 h-7 w-auto self-start brightness-0 invert sm:h-9" />
        <div className="rounded-xl bg-white p-1.5">
          <ProductScreen name={screen} sizes="25rem" priority />
        </div>
      </div>
      <div className="grid grid-rows-[minmax(0,3fr)_minmax(0,2fr)] gap-3 sm:gap-4">
        <div className="relative overflow-hidden rounded-2xl bg-gray-200">
          <Photo name="staff-laptop" alt="" priority sizes="(min-width: 960px) 13rem, 33vw" aspect={0.65} />
        </div>
        <div className="grid place-items-center rounded-2xl bg-josh-light px-3">
          {logo?.url ? (
            <Image src={logo.url} alt="" width={logo.width ?? 240} height={logo.height ?? 60} sizes="160px" className="h-auto max-h-10 w-full max-w-[7.5rem] object-contain" />
          ) : (
            <span aria-hidden="true" className="text-center font-sans text-[15px] font-bold leading-tight text-ink sm:text-xl">
              {competitor}
            </span>
          )}
        </div>
      </div>
      <span aria-hidden="true" className="absolute bottom-[20%] left-[66.67%] grid h-10 w-10 sm:h-12 sm:w-12 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full bg-white font-sans text-[15px] font-semibold text-ink">
        vs
      </span>
    </div>
  );
}
