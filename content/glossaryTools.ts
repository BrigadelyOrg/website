/**
 * Glossary terms that show a calculator card in the middle of the entry
 * (Phase G; design-notes/glossary-entry.md). The card appears only once the
 * calculator is live and reviewed (lib/tools.ts).
 */
export const GLOSSARY_TOOLS: Readonly<Record<string, "paye-calculator" | "employee-cost-calculator">> = {
  paye: "paye-calculator",
  "gross-pay-vs-net-pay": "paye-calculator",
  "annual-paye-returns-form-h1": "paye-calculator",
  "prorated-salary": "paye-calculator",
  "13th-month-salary": "paye-calculator",
  "basic-housing-transport-allowances": "employee-cost-calculator",
  "contributory-pension": "employee-cost-calculator",
  nsitf: "employee-cost-calculator",
  itf: "employee-cost-calculator",
  "group-life-insurance": "employee-cost-calculator",
};
