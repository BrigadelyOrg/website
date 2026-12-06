import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import FeatureFaqs from "@/components/features/FeatureFaqs";
import { EYEBROW, FOCUS_RING, H2 } from "@/components/features/shared";
import { formatPostDate } from "@/lib/blog/format";
import { SIGNUP_URL, TRIAL_CTA } from "@/lib/site";
import { TOOLS } from "@/lib/tools";
import { cn } from "@/lib/utils";

type ToolLayoutProps = {
  slug: string;
  title: string;
  intro: string;
  calculator: ReactNode;
  /** The method, in plain words. */
  method: ReactNode;
  effectiveDate: string;
  reviewedAt: string | null;
  sources?: { label: string; url: string | null }[];
  faqs: { question: string; answer: string }[];
};

/**
 * The calculator pages (Phase F of the SEO brief; design note in
 * docs/seo/design-notes/calculators.md): breadcrumb and hero, the calculator,
 * the method, effective and review dates, "Not tax advice", FAQ, the other
 * tools and a closing CTA.
 */
export default function ToolLayout({ slug, title, intro, calculator, method, effectiveDate, reviewedAt, sources, faqs }: ToolLayoutProps) {
  const others = TOOLS.filter((tool) => tool.slug !== slug);
  return (
    <main>
      <section className="bg-[#F4EFE4] px-6 pb-16 pt-32 lg:pt-40">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="font-sans text-sm text-gray-600">
            <Link href="/" className={cn("rounded-sm hover:text-primary-dark", FOCUS_RING)}>Home</Link>
            <span aria-hidden="true" className="mx-2">›</span>
            <Link href="/tools" className={cn("rounded-sm hover:text-primary-dark", FOCUS_RING)}>Tools</Link>
            <span aria-hidden="true" className="mx-2">›</span>
            <span aria-current="page" className="text-[#111111]">{title}</span>
          </nav>
          <h1 className="mt-10 max-w-3xl text-balance font-sans text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#111111] md:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl font-sans text-lg leading-relaxed text-gray-600">{intro}</p>
        </div>
      </section>

      <section aria-label="Calculator" className="px-6 py-14">
        <div className="mx-auto max-w-6xl">{calculator}</div>
      </section>

      <section aria-labelledby="method-heading" className="px-6 pb-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h2 id="method-heading" className="font-sans text-2xl font-black tracking-[-0.02em] text-[#111111]">How it&apos;s calculated</h2>
            <div className="mt-4 space-y-3 font-sans text-[15px] leading-relaxed text-gray-700">{method}</div>
          </div>
          <aside className="rounded-3xl border border-gray-200 p-6 font-sans text-sm">
            <p>
              <span className="font-semibold text-[#111111]">Rules effective from:</span> {formatPostDate(effectiveDate)}
            </p>
            <p className="mt-2">
              <span className="font-semibold text-[#111111]">Last reviewed:</span> {reviewedAt ? formatPostDate(reviewedAt) : "Not yet reviewed"}
            </p>
            {sources && sources.length > 0 && (
              <ul className="mt-3 space-y-1 text-gray-600">
                {sources.map((source) => (
                  <li key={source.label}>{source.url ? <a href={source.url} className="underline underline-offset-2">{source.label}</a> : source.label}</li>
                ))}
              </ul>
            )}
            <p className="mt-4 font-semibold text-[#111111]">Not tax advice.</p>
            <p className="mt-1 text-gray-600">Check important figures with a tax adviser or your State Internal Revenue Service.</p>
          </aside>
        </div>
      </section>

      {faqs.length > 0 && (
        <section aria-labelledby="faq-heading" className="px-6 pb-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <h2 id="faq-heading" className={cn(H2, "text-[#111111]")}>
              Questions and <span className="text-primary">limits.</span>
            </h2>
            <FeatureFaqs faqs={faqs} />
          </div>
        </section>
      )}

      <section aria-labelledby="other-tools-heading" className="bg-[#F4EFE4] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className={cn(EYEBROW, "text-primary-dark")}>More tools</p>
          <h2 id="other-tools-heading" className="mt-3 font-sans text-2xl font-black tracking-[-0.02em] text-[#111111]">Other tools</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {[...others.map((t) => ({ href: `/tools/${t.slug}`, name: t.name, description: t.description })), { href: "/pricing", name: "Brigadely cost estimator", description: "What Brigadely would cost for your team size, including VAT." }].map((tool) => (
              <li key={tool.href}>
                <Link href={tool.href} className={cn("group flex h-full flex-col rounded-3xl bg-white p-6 transition hover:shadow-sm", FOCUS_RING)}>
                  <span className="font-sans text-lg font-bold text-[#111111] group-hover:text-primary-dark">{tool.name}</span>
                  <span className="mt-2 flex-1 font-sans text-sm leading-relaxed text-gray-600">{tool.description}</span>
                  <span className="mt-4 inline-flex items-center gap-1 font-sans text-sm font-semibold text-primary-dark">
                    Open <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="tool-cta-heading" className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 id="tool-cta-heading" className={cn(H2, "text-[#111111]")}>
            Run this automatically every month with <span className="text-primary">Brigadely.</span>
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={cn("rounded-full bg-primary px-7 py-4 font-sans text-sm font-semibold text-white hover:bg-primary-dark", FOCUS_RING)}>
              {TRIAL_CTA}
            </Link>
            <Link href="/book-a-demo" className={cn("rounded-full border border-[#111111]/20 px-7 py-4 font-sans text-sm font-semibold text-[#111111] hover:border-[#111111]/50", FOCUS_RING)}>
              Book a demo
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
