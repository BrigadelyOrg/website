import Link from "next/link";

import { EYEBROW, H2 } from "@/components/features/shared";
import { BUTTON_PRIMARY } from "@/components/pages/styles";
import { LIVE_REMITTANCES } from "@/content/capabilities";
import { SIGNUP_URL, TRIAL_DAYS } from "@/lib/site";

const steps = [
  {
    title: "Connect your business.",
    body: "Import your employee roster, configure your org structure, and link your bank and statutory accounts. Most teams are operational in under a day, with no implementation consultant.",
    detail: ["Import employee records", "Configure departments and roles", "Link bank and payment accounts", "Set up approval chains"],
  },
  {
    title: "Run your first payroll.",
    body: `Select your pay period, review the automated deduction calculations, and approve. Payslips go to employees automatically. ${LIVE_REMITTANCES} are queued for remittance.`,
    detail: ["Automated statutory calculations", "Payslip generation and delivery", "Remittance schedule created", "Audit trail started"],
  },
  {
    title: "Expand what you run on Brigadely.",
    body: `Every cycle after that, Brigadely remits and files ${LIVE_REMITTANCES} and updates your ledger. As you grow, bring vendor payments, contractor payroll, expense approvals and cross-border payouts into the same operating layer.`,
    detail: [`${LIVE_REMITTANCES} remitted and filed`, "Full audit trail by pay period", "Vendor and contractor payments", "Cross-border USDC payouts"],
  },
];

/** A drawn tick (no icon library, no circle). */
const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-primary" fill="none">
    <path d="M3 8.5l3 3L13 4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Three steps from sign-up to running everything on Brigadely, as a numbered
 * timeline: the number on a rule, then the step and what it sets up.
 */
const HowItWorks = () => {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-24 border-t border-gray-100 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <p className={`${EYEBROW} text-primary-dark`}>How it works</p>
            <h2 id="how-heading" className={`${H2} mt-5 text-[#111111]`}>
              From sign-up to first payroll in three <span className="text-primary">steps.</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-base leading-relaxed text-gray-600">
            Most teams run their first compliant payroll within a week of signing up, without disrupting existing workflows.
          </p>
        </div>

        <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col">
              <div className="flex items-center gap-4">
                <span className="grid h-11 min-w-11 place-items-center rounded-xl bg-[#111111] px-2 font-sans text-sm font-bold tabular-nums text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-[#111111]/15" />
              </div>
              <h3 className="mt-7 font-sans text-2xl font-black leading-tight tracking-[-0.02em] text-[#111111]">{step.title}</h3>
              <p className="mt-4 font-sans text-[15px] leading-relaxed text-gray-600">{step.body}</p>
              <ul className="mt-6 space-y-2.5 rounded-2xl bg-[#F4EFE4] p-5">
                {step.detail.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-sans text-sm text-[#111111]">
                    <Tick />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={BUTTON_PRIMARY}>
            Start free trial
          </Link>
          <p className="font-sans text-sm text-gray-600">{TRIAL_DAYS} days free. No commitment required.</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
