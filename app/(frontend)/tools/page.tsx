import { notFound } from "next/navigation";

import { EYEBROW } from "@/components/features/shared";
import { ALL_TOOLS, ToolCard } from "@/components/tools/ToolLayout";
import { buildMetadata } from "@/lib/metadata";
import { TAX_TOOLS_ENABLED, TOOLS, toolIndexable } from "@/lib/tools";
import { cn } from "@/lib/utils";
import { Backdrop, H1 } from "@/components/pages/styles";

export const metadata = buildMetadata({
  path: "/tools",
  title: "Free Payroll & Tax Tools for Nigerian Employers",
  description: "Free calculators for Nigerian employers: PAYE on a salary under the 2026 rules, and what an employee costs your business. Figures stay on your device.",
  noindex: !TOOLS.every(toolIndexable),
});

/** The tools hub: the calculators and the pricing page's cost estimator. */
export default function ToolsPage() {
  if (!TAX_TOOLS_ENABLED) notFound();
  return (
    <main>
      <section className="relative overflow-hidden bg-gray-100 px-6 pb-24 pt-32 lg:pt-40">
        <Backdrop />
        <div className="relative mx-auto max-w-7xl">
          <p className={cn(EYEBROW, "text-primary-dark")}>Free tools</p>
          <h1 className={cn(H1, "mt-5 max-w-4xl")}>Work out the numbers before you run payroll.</h1>
          <p className="mt-6 max-w-[60ch] font-sans text-lg leading-[1.55] text-gray-600">
            For Nigerian employers, under the tax rules in force since January 2026. Nothing you type leaves your device.
          </p>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {ALL_TOOLS.map((tool) => (
              <li key={tool.href}>
                <ToolCard tool={tool} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
