import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import Cta from "@/components/cta/Cta";
import DemoLink from "@/components/cta/DemoLink";
import FeatureFaqs from "@/components/features/FeatureFaqs";
import { EYEBROW, FOCUS_RING, H2, ON_DARK_ACCENT } from "@/components/features/shared";
import ComparisonMark, { type Mark } from "@/components/pages/compare/ComparisonMark";
import Emphasis from "@/components/pages/Emphasis";
import PreviewBanner from "@/components/pages/PreviewBanner";
import {
  BUTTON_PRIMARY,
  BUTTON_SECONDARY,
  GLASS,
  GLASS_DARK,
  GLASS_PILL,
  GridBackdrop,
  H1,
  INK_BAND,
  TrustedLogos,
} from "@/components/pages/styles";
import { formatPostDate } from "@/lib/blog/format";
import { buildMetadata, ROBOTS_NOINDEX } from "@/lib/metadata";
import { getComparison } from "@/lib/pages/queries";
import { findRedirect } from "@/lib/redirects";
import { SIGNUP_URL, TRIAL_CTA } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";
import { cn } from "@/lib/utils";
import type { Comparison } from "@/payload-types";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };
type Row = NonNullable<Comparison["rows"]>[number];
type Category = { name: string; rows: Row[] };

/** Rows without a category are shown under this heading. */
const UNCATEGORISED = "Side by side";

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

/** The rows grouped by category, in the order each category first appears. */
function groupRows(rows: Row[]): Category[] {
  const categories = new Map<string, Row[]>();
  for (const row of rows) {
    const name = row.category?.trim() || UNCATEGORISED;
    categories.set(name, [...(categories.get(name) ?? []), row]);
  }
  return [...categories].map(([name, categoryRows]) => ({ name, rows: categoryRows }));
}

const pad = (n: number) => String(n).padStart(2, "0");
const anchor = (index: number) => `category-${index + 1}`;

/** The marks one side has in a category, for the hero scorecard. */
const marksOf = (rows: Row[], side: "brigadelyMark" | "otherMark") =>
  rows.map((row) => row[side]).filter((mark): mark is Mark => Boolean(mark));

/**
 * A dated, factual comparison (Phase E of the SEO brief). The hero's
 * scorecard links to each category; each category is a short table with a
 * tick, half tick or cross per side and the facts behind it; a dark band says
 * who each option suits; then FAQs and the closing call to action. The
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
  const categories = groupRows(page.rows ?? []);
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

      {/* 1. Hero: the question on the left, the scorecard on the right */}
      <section className="relative overflow-hidden bg-[#F4EFE4] px-6 pb-20 pt-32 lg:pb-24 lg:pt-40">
        <GridBackdrop />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb" className="font-sans text-sm text-gray-600">
              <Link href="/" className={cn("rounded-sm hover:text-primary-dark", FOCUS_RING)}>Home</Link>
              <span aria-hidden="true" className="mx-2">›</span>
              <span aria-current="page" className="text-[#111111]">{page.title}</span>
            </nav>
            <p className={cn(EYEBROW, "mt-10 text-primary-dark")}>Compare</p>
            <h1 className={cn(H1, "mt-5")}>
              <Emphasis text={page.title} emphasis={page.title.startsWith("Brigadely") ? "Brigadely" : null} />
            </h1>
            <p className="mt-6 max-w-xl font-sans text-lg leading-relaxed text-gray-700">{page.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={BUTTON_PRIMARY}>
                {TRIAL_CTA}
              </Link>
              <DemoLink className={BUTTON_SECONDARY} />
            </div>
          </div>

          <Scorecard competitor={page.competitor} categories={categories} checkedOn={page.checkedOn} />
        </div>
      </section>

      {/* 2. Confirmed customer logos */}
      <TrustedLogos className="border-b border-gray-100" />

      {/* 3. One numbered table per category */}
      {categories.map((category, index) => (
        <section
          key={category.name}
          id={anchor(index)}
          aria-labelledby={`${anchor(index)}-heading`}
          className={cn("scroll-mt-24 px-6", index === 0 ? "pt-24" : "pt-20", index === categories.length - 1 && "pb-24")}
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex items-baseline gap-5 border-t-2 border-[#111111] pt-6">
              <span aria-hidden="true" className="font-sans text-sm font-bold tabular-nums text-primary-dark">
                {pad(index + 1)}
              </span>
              <h2 id={`${anchor(index)}-heading`} className="font-sans text-2xl font-black tracking-[-0.02em] text-[#111111] md:text-3xl">
                {category.name}
              </h2>
            </div>
            <CategoryTable category={category} competitor={page.competitor} />
          </div>
        </section>
      ))}

      {/* 4. Dark band: who each option suits */}
      {(page.bestForBrigadely || page.bestForOther) && (
        <section aria-labelledby="best-for-heading" className={cn("relative overflow-hidden px-6 py-24 md:py-28", INK_BAND)}>
          <GridBackdrop tone="dark" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-primary/25 blur-[120px]"
          />
          <div className="relative mx-auto max-w-6xl">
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
                  <p className="mt-4 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-white/60" aria-hidden="true">
                    Best for
                  </p>
                  <p className="mt-2 whitespace-pre-line font-sans text-lg leading-relaxed text-white">{page.bestForBrigadely}</p>
                </div>
              )}
              {page.bestForOther && (
                <div className={cn(GLASS_DARK, "p-8 md:p-10")}>
                  <p className="font-sans text-2xl font-black tracking-[-0.02em] text-white" aria-hidden="true">
                    {page.competitor}
                  </p>
                  <h3 className="sr-only">{page.competitor} is best for</h3>
                  <p className="mt-4 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-white/60" aria-hidden="true">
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

      {/* 6. Closing call to action */}
      <div className={cn("px-3 pb-6 lg:px-4", faqs.length === 0 && "pt-24")}>
        <Cta stage="decision" tone="dark" placement="compare-end" className="mx-auto max-w-[88rem]" />
      </div>
    </main>
  );
}

/**
 * The hero's glass card: Brigadely and the other option side by side, then a
 * link to each category with its ticks and crosses at a glance, and the date
 * the facts were checked.
 */
function Scorecard({
  competitor,
  categories,
  checkedOn,
}: {
  competitor: string;
  categories: Category[];
  checkedOn?: string | null;
}) {
  return (
    <div className="relative">
      <div className={cn(GLASS, "p-3")}>
        {/* The two sides */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-xl bg-white px-5 py-6">
          <div className="flex justify-center">
            <Image src="/img/logo1.png" alt="Brigadely" width={1334} height={341} sizes="140px" className="h-7 w-auto" />
          </div>
          <span aria-hidden="true" className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-gray-500">
            vs
          </span>
          <p className="text-center font-sans text-xl font-black tracking-[-0.02em] text-[#111111]">{competitor}</p>
        </div>

        {/* Categories at a glance */}
        {categories.length > 0 && (
          <nav aria-label="Comparison categories" className="px-2 pb-1 pt-3">
            <ul className="divide-y divide-[#111111]/[0.07]">
              {categories.map((category, index) => {
                const ours = marksOf(category.rows, "brigadelyMark");
                const theirs = marksOf(category.rows, "otherMark");
                return (
                  <li key={category.name}>
                    <Link
                      href={`#${anchor(index)}`}
                      className={cn(
                        "group grid grid-cols-[1.6rem_minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-3 py-3.5 transition-colors hover:bg-white/80",
                        FOCUS_RING,
                      )}
                    >
                      <span aria-hidden="true" className="font-sans text-xs font-bold tabular-nums text-gray-500">
                        {pad(index + 1)}
                      </span>
                      <span className="truncate font-sans text-sm font-semibold text-[#111111] group-hover:text-primary-dark">
                        {category.name}
                      </span>
                      {ours.length + theirs.length > 0 ? (
                        <span aria-hidden="true" className="flex items-center gap-3">
                          <MarkRow marks={ours} />
                          <span className="h-4 w-px bg-[#111111]/15" />
                          <MarkRow marks={theirs} />
                        </span>
                      ) : (
                        <span className="font-sans text-xs tabular-nums text-gray-600">
                          {category.rows.length} {category.rows.length === 1 ? "criterion" : "criteria"}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>

      {checkedOn && (
        <p className={cn(GLASS_PILL, "absolute -bottom-5 left-6 tabular-nums")}>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
          Facts checked on <time dateTime={checkedOn}>{formatPostDate(checkedOn)}</time>
        </p>
      )}
    </div>
  );
}

function MarkRow({ marks }: { marks: Mark[] }) {
  return (
    <span className="flex items-center gap-0.5">
      {marks.length > 0 ? (
        marks.map((mark, i) => <ComparisonMark key={i} mark={mark} className="[&_svg]:h-4 [&_svg]:w-4" />)
      ) : (
        <span className="w-4 text-center font-sans text-xs text-gray-400">–</span>
      )}
    </span>
  );
}

/**
 * One category's rows as a table: the criterion, then Brigadely and the other
 * option, each with its mark and the facts. Below md the header is read by
 * screen readers only and each cell carries its own label.
 */
function CategoryTable({ category, competitor }: { category: Category; competitor: string }) {
  return (
    <table className="mt-8 w-full border-separate border-spacing-0 text-left font-sans max-md:block">
      <caption className="sr-only">
        {category.name}: Brigadely compared with {competitor}
      </caption>
      <thead className="max-md:sr-only">
        <tr>
          <th scope="col" className="w-[30%] pb-4 pr-6 align-bottom">
            <span className="sr-only">What</span>
          </th>
          <th scope="col" className="w-[35%] rounded-t-2xl bg-brand-mint/60 px-6 pb-4 pt-5 align-bottom">
            <Image src="/img/logo1.png" alt="Brigadely" width={1334} height={341} sizes="110px" className="h-5 w-auto" />
          </th>
          <th scope="col" className="w-[35%] px-6 pb-4 pt-5 align-bottom text-base font-black tracking-[-0.01em] text-[#111111]">
            {competitor}
          </th>
        </tr>
      </thead>
      <tbody className="max-md:block max-md:space-y-3">
        {category.rows.map((row, i) => {
          const last = i === category.rows.length - 1;
          return (
            <tr
              key={row.id ?? row.criterion}
              className="align-top max-md:grid max-md:grid-cols-2 max-md:gap-x-3 max-md:gap-y-4 max-md:rounded-2xl max-md:border max-md:border-gray-200 max-md:p-5"
            >
              <th
                scope="row"
                className="border-t border-gray-200 py-6 pr-6 text-[15px] font-bold leading-snug text-[#111111] max-md:col-span-2 max-md:border-0 max-md:p-0"
              >
                {row.criterion}
              </th>
              <td
                className={cn(
                  "border-t border-gray-200 bg-brand-mint/60 px-6 py-6 text-[15px] leading-relaxed text-[#111111] max-md:rounded-xl max-md:border-0 max-md:p-3.5",
                  last && "md:rounded-b-2xl",
                )}
              >
                <span aria-hidden="true" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-primary-dark md:hidden">
                  Brigadely
                </span>
                {row.brigadelyMark && <ComparisonMark mark={row.brigadelyMark} className="mb-2 flex" />}
                {row.brigadely}
              </td>
              <td className="border-t border-gray-200 px-6 py-6 text-[15px] leading-relaxed text-gray-700 max-md:rounded-xl max-md:border-0 max-md:bg-gray-50 max-md:p-3.5">
                <span aria-hidden="true" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-gray-600 md:hidden">
                  {competitor}
                </span>
                {row.otherMark && <ComparisonMark mark={row.otherMark} className="mb-2 flex" />}
                {row.other}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
