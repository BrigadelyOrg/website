import { notFound } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import EmailCapture from "@/components/leads/EmailCapture";
import PayeCalculator from "@/components/tools/PayeCalculator";
import ToolLayout from "@/components/tools/ToolLayout";
import { LEADS_ENABLED } from "@/lib/leads/enabled";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { PAYE_RULES_2026 } from "@/lib/tax/ng-paye-2026";
import { TAX_TOOLS_ENABLED, TOOLS, toolIndexable } from "@/lib/tools";

const TOOL = TOOLS.find((t) => t.slug === "paye-calculator")!;
const TITLE = "PAYE calculator for Nigerian employees";

export const metadata = buildMetadata({
  path: "/tools/paye-calculator",
  title: "PAYE Calculator for Nigeria (2026 Rules)",
  description: "Work out the PAYE on a salary under Nigeria's 2026 tax rules, with pension and rent relief, and the take-home pay that's left. Free; figures stay on your device.",
  noindex: !toolIndexable(TOOL),
});

export default function PayeCalculatorPage() {
  if (!TAX_TOOLS_ENABLED) notFound();
  const rules = PAYE_RULES_2026;
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Tools", path: "/tools" }, { name: TITLE, path: "/tools/paye-calculator" }])} />
      <ToolLayout
        slug={TOOL.slug}
        title={TITLE}
        intro="Work out the PAYE on a salary under the 2026 rules, and the take-home pay that's left."
        calculator={
          <PayeCalculator
            followUp={LEADS_ENABLED ? <EmailCapture variant="calculator-followup" placement="paye-calculator" tool="paye-calculator" /> : undefined}
          />
        }
        method={
          <>
            <p>
              We take the year&apos;s gross pay and subtract the employee&apos;s own pension contribution and rent relief
              ({Math.round(rules.rentRelief.rate * 100)}% of the year&apos;s rent, up to ₦{rules.rentRelief.cap.toLocaleString("en-NG")}).
            </p>
            <p>
              What remains is taxed band by band: 0% on the first ₦{(rules.bands[0].upTo ?? 0).toLocaleString("en-NG")}, then rates
              rising to {Math.round((rules.bands.at(-1)?.rate ?? 0) * 100)}% on the highest slice. The monthly PAYE is the year&apos;s tax
              divided by twelve.
            </p>
          </>
        }
        effectiveDate={rules.effectiveDate}
        reviewedAt={rules.reviewedAt}
        sources={rules.sources}
        faqs={[
          {
            question: "Where do the rates come from?",
            answer: "From the Nigeria Tax Act 2025, which took effect in January 2026. The sources are listed beside the method.",
          },
          {
            question: "What doesn't it cover?",
            answer:
              "It covers employment income for one employee, assuming the same pay every month. It doesn't cover other income, other reliefs or deductions (such as NHF), or mid-year changes in pay.",
          },
          {
            question: "Are my figures saved?",
            answer: "No. The calculation runs on your device. Nothing you enter is sent to Brigadely or stored.",
          },
        ]}
      />
    </>
  );
}
