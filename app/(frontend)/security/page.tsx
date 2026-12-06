import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { EYEBROW, FOCUS_RING, H2 } from "@/components/features/shared";
import { SECURITY_CONTACT, SECURITY_TOPICS } from "@/content/security";
import { buildMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { GridBackdrop } from "@/components/pages/styles";

/**
 * A skeleton until every statement in content/security.ts is confirmed. Until
 * then it is hidden in production (404) unless ENABLE_SECURITY_PAGE=true, kept
 * out of search results (noindex), the sitemap and the menus.
 * TODO(selim): once everything is confirmed, drop `noindex`, add the page to
 * app/(frontend)/sitemap.ts and link it from the footer.
 */
const ENABLED = process.env.ENABLE_SECURITY_PAGE === "true" || process.env.NODE_ENV === "development";

export const metadata: Metadata = buildMetadata({
  path: "/security",
  title: "Security",
  description: "How Brigadely protects your business's money and data: data protection, roles and approvals, audit trail and payment infrastructure.",
  noindex: true,
});

export default function SecurityPage() {
  if (!ENABLED) notFound();

  return (
    <main>
      <section className="relative overflow-hidden bg-[#F4EFE4] px-6 pb-20 pt-36 lg:pt-44">
        <GridBackdrop />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className={cn(EYEBROW, "text-primary-dark")}>Security</p>
          <h1 className="mt-5 text-balance font-sans text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#111111] md:text-6xl">
            How Brigadely protects your money and <span className="text-primary">data.</span>
          </h1>
          <nav aria-label="On this page" className="mt-10">
            <ul className="flex flex-wrap justify-center gap-2">
              {SECURITY_TOPICS.map((topic) => (
                <li key={topic.id}>
                  <a
                    href={`#${topic.id}`}
                    className={cn("inline-flex rounded-full border border-[#111111]/15 bg-white px-4 py-2 font-sans text-sm font-medium text-[#111111] hover:border-[#111111]/40", FOCUS_RING)}
                  >
                    {topic.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div className="px-6 py-20">
        <div className="mx-auto max-w-5xl space-y-6">
          {SECURITY_TOPICS.map((topic) => (
            <section
              key={topic.id}
              id={topic.id}
              aria-labelledby={`${topic.id}-heading`}
              className="grid scroll-mt-28 gap-6 rounded-3xl border border-gray-200 p-8 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:p-10"
            >
              <div>
                <h2 id={`${topic.id}-heading`} className="font-sans text-2xl font-black tracking-[-0.02em] text-[#111111]">
                  {topic.title}
                </h2>
                <p className="mt-3 font-sans text-sm leading-relaxed text-gray-600">{topic.summary}</p>
              </div>
              <ul className="space-y-4">
                {topic.statements.map((statement) => (
                  <li
                    key={statement.text}
                    className={cn(
                      "font-sans text-[15px] leading-relaxed",
                      statement.confirmed
                        ? "text-[#111111]"
                        : "rounded-xl border border-dashed border-amber-400 bg-amber-50 px-4 py-3 text-amber-900",
                    )}
                  >
                    {statement.text}
                    {statement.link && (
                      <>
                        {" "}
                        <Link href={statement.link.href} className={cn("font-semibold text-primary underline-offset-4 hover:underline", FOCUS_RING)}>
                          {statement.link.label}
                        </Link>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section aria-labelledby="report-heading" className="rounded-3xl bg-[#111111] p-8 text-white md:p-10">
            <h2 id="report-heading" className={cn(H2, "text-3xl md:text-4xl")}>
              Report a security issue
            </h2>
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-gray-300">
              If you think you have found a vulnerability in Brigadely, email{" "}
              <a href={`mailto:${SECURITY_CONTACT}`} className={cn("font-semibold text-white underline underline-offset-4", FOCUS_RING)}>
                {SECURITY_CONTACT}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
