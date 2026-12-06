import { notFound } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import EmailCapture from "@/components/leads/EmailCapture";
import EmployeeCostCalculator from "@/components/tools/EmployeeCostCalculator";
import ToolLayout from "@/components/tools/ToolLayout";
import { LEADS_ENABLED } from "@/lib/leads/enabled";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { EMPLOYER_COST_RULES_2026 } from "@/lib/tax/employee-cost";
import { TAX_TOOLS_ENABLED, TOOLS, toolIndexable } from "@/lib/tools";

const TOOL = TOOLS.find((t) => t.slug === "employee-cost-calculator")!;
const TITLE = "Employee cost calculator for Nigerian businesses";
const pct = (rate: number) => `${Math.round(rate * 1000) / 10}%`;

export const metadata = buildMetadata({
  path: "/tools/employee-cost-calculator",
  title: "Employee Cost Calculator for Nigeria",
  description: "See what an employee costs your business each month in Nigeria: salary plus employer pension, NSITF and ITF. Free; figures stay on your device.",
  noindex: !toolIndexable(TOOL),
});

export default function EmployeeCostCalculatorPage() {
  if (!TAX_TOOLS_ENABLED) notFound();
  const rules = EMPLOYER_COST_RULES_2026;
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Tools", path: "/tools" }, { name: TITLE, path: "/tools/employee-cost-calculator" }])} />
      <ToolLayout
        slug={TOOL.slug}
        title={TITLE}
        intro="See what an employee costs your business each month: salary plus employer pension, NSITF and ITF."
        calculator={
          <EmployeeCostCalculator
            followUp={
              LEADS_ENABLED ? (
                <EmailCapture variant="calculator-followup" placement="employee-cost-calculator" tool="employee-cost-calculator" />
              ) : undefined
            }
          />
        }
        method={
          <>
            <p>We add the employer&apos;s statutory contributions to the employee&apos;s gross pay:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>employer pension: {pct(rules.employerPensionRate)} of basic salary, housing and transport;</li>
              <li>NSITF: {pct(rules.nsitfRate)} of total pay;</li>
              <li>ITF: {pct(rules.itfRate)} of total pay, for employers with five or more staff or ₦50 million or more in turnover.</li>
            </ul>
          </>
        }
        effectiveDate={rules.effectiveDate}
        reviewedAt={rules.reviewedAt}
        faqs={[
          {
            question: "Where do the rates come from?",
            answer:
              "The minimum employer pension is set by the Pension Reform Act 2014. NSITF funds the Employee Compensation Scheme, and ITF is the Industrial Training Fund levy.",
          },
          {
            question: "What isn't included?",
            answer:
              "Group life insurance, health insurance, bonuses such as a 13th month salary, leave allowances and any other benefits you offer. Brigadely's own fees are on the pricing page.",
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
