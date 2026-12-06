import Link from "next/link";

import { EYEBROW, H2 } from "@/components/features/shared";
import { BUTTON_PRIMARY } from "@/components/pages/styles";
import { LIVE_REMITTANCES } from "@/content/capabilities";
import { SIGNUP_URL, TRIAL_DAYS } from "@/lib/site";

const steps = [
  {
    title: "Connect your business.",
    body: "Import your employee roster, configure your org structure, and link your bank and statutory accounts. Most teams are operational in under a day, with no implementation consultant.",
    detail: ["Import your current staff", "Email new hires a contract to sign and join", "Link bank and payment accounts", "Set up approval chains"],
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
  <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-[5px] h-3 w-3 shrink-0 text-primary" fill="none">
    <path d="M3 8.5l3 3L13 4.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Three steps from sign-up to running everything on Brigadely: a sticky
 * heading beside an editorial list, one row per step with what it sets up.
 */
const HowItWorks = () => {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-20 px-6 py-24 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className={`${EYEBROW} text-primary-dark`}>How it works</p>
          <h2 id="how-heading" className={`${H2} mt-4 text-ink`}>
            From sign-up to first payroll in three <span className="text-primary">steps.</span>
          </h2>
          <p className="mt-5 max-w-[40ch] font-sans text-lg leading-[1.55] text-gray-600">
            Most teams run their first compliant payroll within a week of signing up, without disrupting existing workflows.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={BUTTON_PRIMARY}>
              Start free trial
            </Link>
            <p className="font-sans text-sm text-gray-600">{TRIAL_DAYS} days free</p>
          </div>
        </div>

        <ol className="border-t border-gray-300">
          {steps.map((step, index) => (
            <li key={step.title} className="grid gap-6 border-b border-gray-300 py-9 sm:grid-cols-[3.5rem_minmax(0,1fr)] md:grid-cols-[3.5rem_minmax(0,1fr)_15rem]">
              <span className="font-sans text-sm font-medium tabular-nums text-gray-600">Step {index + 1}</span>
              <div>
                <h3 className="font-sans text-xl font-semibold leading-[1.36] text-ink md:text-[1.375rem]">{step.title}</h3>
                <p className="mt-3 max-w-[60ch] font-sans text-base leading-[1.55] text-gray-600">{step.body}</p>
              </div>
              <ul className="space-y-2 sm:col-start-2 md:col-start-3">
                {step.detail.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-sans text-sm leading-6 text-ink">
                    <Tick />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
