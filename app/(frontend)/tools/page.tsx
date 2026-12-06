import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { EYEBROW, FOCUS_RING } from "@/components/features/shared";
import { buildMetadata } from "@/lib/metadata";
import { TAX_TOOLS_ENABLED, TOOLS, toolIndexable } from "@/lib/tools";
import { cn } from "@/lib/utils";
import { GridBackdrop } from "@/components/pages/styles";

export const metadata = buildMetadata({
  path: "/tools",
  title: "Free Payroll & Tax Tools for Nigerian Employers",
  description: "Free calculators for Nigerian employers: PAYE on a salary under the 2026 rules, and what an employee costs your business. Figures stay on your device.",
  noindex: !TOOLS.every(toolIndexable),
});

/** The tools hub: one card per calculator (hidden with the calculators until NEXT_PUBLIC_ENABLE_TAX_TOOLS is on). */
export default function ToolsPage() {
  if (!TAX_TOOLS_ENABLED) notFound();
  return (
    <main>
      <section className="relative overflow-hidden bg-[#F4EFE4] px-6 pb-16 pt-32 lg:pt-40">
        <GridBackdrop />
        <div className="relative mx-auto max-w-6xl">
          <p className={cn(EYEBROW, "text-primary-dark")}>Tools</p>
          <h1 className="mt-5 max-w-3xl text-balance font-sans text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#111111] md:text-5xl">
            Free payroll and tax tools for Nigerian employers
          </h1>
        </div>
      </section>
      <section className="px-6 py-16">
        <ul className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
          {TOOLS.map((tool) => (
            <li key={tool.slug}>
              <Link href={`/tools/${tool.slug}`} className={cn("group flex h-full flex-col rounded-3xl border border-gray-200 p-7 transition hover:border-primary/40", FOCUS_RING)}>
                <span className="font-sans text-xl font-bold text-[#111111] group-hover:text-primary-dark">{tool.name}</span>
                <span className="mt-2 flex-1 font-sans text-[15px] leading-relaxed text-gray-600">{tool.description}</span>
                <span className="mt-5 inline-flex items-center gap-1 font-sans text-sm font-semibold text-primary-dark">
                  Open <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
