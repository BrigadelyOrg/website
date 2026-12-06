import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import FeatureFaqs from "@/components/features/FeatureFaqs";
import { FOCUS_RING, H2, H3 } from "@/components/features/shared";
import { CategoryMark } from "@/components/pages/markers";
import { formatPostDate } from "@/lib/blog/format";

import type { Accent } from "@/content/categories";
import { TOOLS } from "@/lib/tools";
import { cn } from "@/lib/utils";
import Cta from "@/components/cta/Cta";
import CalendarSignup from "@/components/leads/CalendarSignup";
import { LEADS_ENABLED } from "@/lib/leads/enabled";
import { Backdrop } from "@/components/pages/styles";

type ToolLayoutProps = {
  slug: string;
  title: string;
  intro: string;
  calculator: ReactNode;
  /** The method, in plain words. */
  method: ReactNode;
  /** When the rules came into force, for rules with a start date. */
  effectiveDate?: string;
  /** When the rates were last checked against the sources. */
  checkedOn: string;
  sources: { label: string; url: string | null }[];
  faqs: { question: string; answer: string }[];
};

/** Every free tool, with its category colour: the calculators and the pricing page's estimator. */
export const ALL_TOOLS: { href: string; name: string; description: string; accent: Accent }[] = [
  ...TOOLS.map((tool) => ({
    href: `/tools/${tool.slug}`,
    name: tool.name,
    description: tool.description,
    accent: (tool.slug === "paye-calculator" ? "kim" : "josh") as Accent,
  })),
  { href: "/pricing#estimator", name: "Brigadely cost estimator", description: "Your plan and a month's cost for your team size, including VAT.", accent: "bud" },
];

/**
 * The calculator pages (Phase F of the SEO brief; design note in
 * docs/seo/design-notes/calculators.md): the calculator straight under the
 * title, then how it works with its sources and date, questions, the other
 * tools and a closing call to action.
 */
export default function ToolLayout({ slug, title, intro, calculator, method, effectiveDate, checkedOn, sources, faqs }: ToolLayoutProps) {
  const others = ALL_TOOLS.filter((tool) => tool.href !== `/tools/${slug}`);
  return (
    <main>
      <section className="relative overflow-hidden bg-gray-100 px-6 pb-20 pt-28 lg:pb-24 lg:pt-36">
        <Backdrop />
        <div className="relative mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="font-sans text-sm text-gray-600">
            <Link href="/" className={cn("rounded-sm hover:text-ink", FOCUS_RING)}>Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <Link href="/tools" className={cn("rounded-sm hover:text-ink", FOCUS_RING)}>Tools</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page" className="text-ink">{title}</span>
          </nav>
          <h1 className="mt-6 max-w-3xl text-balance font-sans text-[2.25rem] font-bold leading-[1.14] text-ink md:text-[3rem]">{title}</h1>
          <p className="mt-4 max-w-[60ch] font-sans text-lg leading-[1.55] text-gray-600">{intro}</p>
          <div className="mt-10">{calculator}</div>
        </div>
      </section>

      {LEADS_ENABLED && <CalendarSignup tool={slug} />}

      <section aria-labelledby="method-heading" className={cn("px-6 py-20 md:py-24", LEADS_ENABLED && "pt-0 md:pt-0")}>
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <h2 id="method-heading" className={cn(H2, "text-ink")}>How it&apos;s worked out</h2>
            <div className="mt-6 max-w-[70ch] space-y-4 font-sans text-base leading-[1.6] text-gray-700">{method}</div>
          </div>
          <aside className="self-start rounded-xl border border-gray-200 p-6 font-sans text-[15px] sm:p-8">
            <h3 className="font-semibold text-ink">Where the rates come from</h3>
            <dl className="mt-4 space-y-2 text-gray-600">
              {effectiveDate && (
                <div className="flex justify-between gap-4">
                  <dt>In force from</dt>
                  <dd className="font-medium text-ink">{formatPostDate(effectiveDate)}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt>Checked on</dt>
                <dd className="font-medium text-ink">{formatPostDate(checkedOn)}</dd>
              </div>
            </dl>
            <ul className="mt-5 space-y-2 border-t border-gray-200 pt-5">
              {sources.map((source) => (
                <li key={source.label}>
                  {source.url ? (
                    <a href={source.url} target="_blank" rel="noopener" className={cn("rounded-sm text-primary-dark underline underline-offset-2 hover:no-underline", FOCUS_RING)}>
                      {source.label}
                    </a>
                  ) : (
                    source.label
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-gray-200 pt-5 text-sm leading-6 text-gray-600">
              An estimate, not tax advice. Check important figures with a tax adviser or your State Internal Revenue Service.
            </p>
          </aside>
        </div>
      </section>

      {faqs.length > 0 && (
        <section aria-labelledby="faq-heading" className="border-t border-gray-200 px-6 py-20 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <h2 id="faq-heading" className={cn(H2, "text-ink")}>Questions and limits</h2>
            <FeatureFaqs faqs={faqs} />
          </div>
        </section>
      )}

      <section aria-labelledby="other-tools-heading" className="bg-gray-100 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 id="other-tools-heading" className={cn(H3, "text-ink")}>Other free tools</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {others.map((tool) => (
              <li key={tool.href}>
                <ToolCard tool={tool} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="px-3 py-6 lg:px-4">
        <Cta stage="decision" tone="dark" placement="tool-end" heading="Let Brigadely do this sum every month." body="It works out everyone's pay and deductions, pays them, and remits and files PAYE and pension." lead="cfo" className="mx-auto max-w-[88rem]" />
      </div>
    </main>
  );
}

/** A link to a tool: its category mark, name, what it answers and an arrow. */
export function ToolCard({ tool }: { tool: (typeof ALL_TOOLS)[number] }) {
  return (
    <Link href={tool.href} className={cn("group flex h-full items-start gap-5 rounded-xl border border-gray-200 bg-white p-6 transition-colors hover:border-ink sm:p-8", FOCUS_RING)}>
      <CategoryMark accent={tool.accent} className="mt-2 h-3 w-3" />
      <span className="flex-1">
        <span className="block font-sans text-lg font-semibold leading-7 text-ink">{tool.name}</span>
        <span className="mt-1.5 block font-sans text-[15px] leading-[1.55] text-gray-600">{tool.description}</span>
      </span>
      <ArrowRight aria-hidden="true" className="mt-1.5 h-5 w-5 shrink-0 text-gray-500 transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
    </Link>
  );
}
