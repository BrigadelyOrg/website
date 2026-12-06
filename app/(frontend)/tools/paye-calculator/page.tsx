import { notFound } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import PayeCalculator from "@/components/tools/PayeCalculator";
import ToolLayout from "@/components/tools/ToolLayout";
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
        intro="See the PAYE on a salary under the rules in force since January 2026, and the take-home pay that's left."
        calculator={<PayeCalculator />}
        method={
          <>
            <p>
              We start with the year&apos;s gross pay and subtract what can be deducted before tax: the employee&apos;s own pension
              contribution, NHF, NHIS and life assurance premiums, and rent relief ({Math.round(rules.rentRelief.rate * 100)}% of the
              year&apos;s rent, up to ₦{rules.rentRelief.cap.toLocaleString("en-NG")}).
            </p>
            <p>What remains is taxed in bands. Each rate applies only to the pay inside its band:</p>
            <table className="w-full max-w-lg border-collapse text-left text-[15px]">
              <caption className="sr-only">Nigerian PAYE bands from January 2026</caption>
              <thead>
                <tr className="border-b border-gray-300 text-ink">
                  <th scope="col" className="py-2 pr-4 font-semibold">Taxable income a year</th>
                  <th scope="col" className="py-2 text-right font-semibold">Rate</th>
                </tr>
              </thead>
              <tbody>
                {rules.bands.map((band, index) => {
                  const from = index === 0 ? 0 : rules.bands[index - 1].upTo;
                  return (
                    <tr key={band.upTo} className="border-b border-gray-200">
                      <td className="py-2 pr-4 tabular-nums">
                        {index === 0
                          ? `First ₦${band.upTo.toLocaleString("en-NG")}`
                          : band.upTo === Infinity
                            ? `Above ₦${from.toLocaleString("en-NG")}`
                            : `₦${from.toLocaleString("en-NG")} to ₦${band.upTo.toLocaleString("en-NG")}`}
                      </td>
                      <td className="py-2 text-right font-medium tabular-nums text-ink">{Math.round(band.rate * 100)}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p>
              Pay at or below the national minimum wage (₦{rules.minimumWageMonthly.toLocaleString("en-NG")} a month) has no PAYE. The
              monthly PAYE is the year&apos;s tax divided by twelve.
            </p>
          </>
        }
        effectiveDate={rules.effectiveDate}
        checkedOn={rules.checkedOn}
        sources={rules.sources}
        faqs={[
          {
            question: "Where do the rates come from?",
            answer: "From the Nigeria Tax Act 2025, which took effect in January 2026. The sources are listed beside the method.",
          },
          {
            question: "What doesn't it cover?",
            answer:
              "It covers employment income for one employee, assuming the same pay every month. It doesn't cover other income, interest on a home loan, or changes in pay during the year.",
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
