import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { EYEBROW, FOCUS_RING, H2 } from "@/components/features/shared";
import Photo from "@/components/pages/Photo";
import { GLASS_PILL, StateDot } from "@/components/pages/styles";
import { LIVE_REMITTANCES } from "@/content/capabilities";

/**
 * Who Brigadely is for: four people, each with a photo, what changes for them
 * and, once its solution page is published, a link to it (`solutionHrefs`:
 * the published pages in the "Who it's for" menu, from the CMS).
 */
const personas = [
  {
    label: "Founders & business owners",
    headline: "Payroll, without a finance team.",
    copy: `Run payroll, remit ${LIVE_REMITTANCES}, and pay contractors without a dedicated finance function, so you can focus on growth.`,
    benefits: ["Payroll in one approval, with payslips", `${LIVE_REMITTANCES} remitted and filed on every run`, "No compliance consultants or spreadsheets"],
    photo: "founders",
    pill: "Payroll approved • 24 payslips",
    solution: "/solutions/founders",
    linkLabel: "Brigadely for founders",
  },
  {
    label: "CFOs & finance leads",
    headline: "Every payment, accounted for.",
    copy: "Own the full picture: every payment leaving the business, to staff, vendors and statutory bodies, recorded and auditable on one ledger.",
    benefits: ["All outgoing payments on one ledger", "Payment status for every pay period", "Audit trail for every statutory filing"],
    photo: "cfo",
    pill: "Supplier invoice INV-0142 • Paid",
    solution: "/solutions/finance-teams",
    linkLabel: "Brigadely for finance leads",
  },
  {
    label: "Finance & accounting teams",
    headline: "Close your books faster.",
    copy: "A full statutory deduction ledger and clean audit trails across every pay period, so month-end close is never a scramble.",
    benefits: ["Deduction ledger exportable by pay period", `Remittance status for ${LIVE_REMITTANCES}`, "Audit-ready records for every filing"],
    photo: "finance-manager",
    pill: "PAYE and pension • Filed",
    solution: "/solutions/finance-teams",
    linkLabel: "Brigadely for finance teams",
  },
  {
    // Multi-client access is live (confirmed 2026-12-06). Per-client filing
    // calendars and deadline alerts aren't confirmed, so they aren't promised here.
    label: "Accountants & advisory firms",
    headline: "Every client, one dashboard.",
    copy: "Manage payroll and statutory remittance for multiple clients from one login. Every deduction, remittance and filing is recorded against each client.",
    benefits: ["All your clients from one login", `${LIVE_REMITTANCES} remitted and filed for each client`, "Remittance records ready to export per client"],
    photo: "accounting-firms",
    pill: "4 clients • One login",
    solution: "/solutions/accounting-firms",
    linkLabel: "Brigadely for accounting firms",
  },
];

/** A drawn tick (no icon library, no circle). */
const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-[5px] h-3 w-3 shrink-0 text-primary" fill="none">
    <path d="M3 8.5l3 3L13 4.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** One person Brigadely is for. `wide` cards put the photo beside the words, so the grid has large and small cells. */
const PersonaCard = ({ persona, href, wide, reverse }) => (
  <li className={`flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white ${wide ? "lg:col-span-2 lg:grid lg:grid-cols-2" : ""}`}>
    <div className={`relative overflow-hidden bg-gray-100 ${wide ? `aspect-[4/3] lg:aspect-auto ${reverse ? "" : "lg:order-2"}` : "aspect-[4/3] lg:aspect-[16/10]"}`}>
      <Photo name={persona.photo} sizes="(min-width: 1280px) 27rem, (min-width: 960px) 33vw, 100vw" aspect={wide ? 0.75 : 1.33} />
      <p aria-hidden="true" className={`${GLASS_PILL} absolute bottom-4 left-4`}>
        <StateDot />
        {persona.pill}
      </p>
    </div>
    <div className="flex flex-1 flex-col p-6 sm:p-8">
      <p className={`${EYEBROW} text-gray-600`}>{persona.label}</p>
      <h3 className={`mt-3 font-sans font-semibold text-ink ${wide ? "text-balance text-[1.75rem] leading-[1.2] lg:text-[2.25rem] lg:leading-[1.14]" : "text-xl leading-[1.36]"}`}>
        {persona.headline}
      </h3>
      {/* On wide cards the headline stays at the top and the rest sits at the bottom, level with the photo's edge. */}
      <p className={`font-sans text-[15px] leading-[1.55] text-gray-600 ${wide ? "mt-3 lg:mt-auto lg:pt-10" : "mt-3"}`}>{persona.copy}</p>
      <ul className="mt-5 space-y-2">
        {persona.benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2.5 font-sans text-[15px] leading-6 text-ink">
            <Tick />
            {benefit}
          </li>
        ))}
      </ul>
      {href && (
        <Link
          href={href}
          className={`inline-flex items-center gap-1.5 self-start rounded-sm pt-6 ${wide ? "" : "mt-auto"} font-sans text-[15px] font-semibold text-primary-dark hover:underline ${FOCUS_RING}`}
        >
          {persona.linkLabel} <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      )}
    </div>
  </li>
);

const WhoItsFor = ({ solutionHrefs = [] }) => {
  const published = new Set(solutionHrefs);
  const link = (persona) => (published.has(persona.solution) ? persona.solution : null);
  const [founders, cfos, financeTeams, accountants] = personas;
  return (
    <section id="who" aria-labelledby="who-heading" className="scroll-mt-20 bg-gray-100 px-6 py-24 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className={`${EYEBROW} text-primary-dark`}>Who it&apos;s for</p>
          <h2 id="who-heading" className={`${H2} mt-4 text-ink`}>
            Built for every operator <span className="text-primary">running a business.</span>
          </h2>
          <p className="mt-5 max-w-[60ch] font-sans text-lg leading-[1.55] text-gray-600">
            Whoever signs off the payments, Brigadely gives them the same ledger and the same record.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          <PersonaCard persona={founders} href={link(founders)} wide />
          <PersonaCard persona={cfos} href={link(cfos)} />
          <PersonaCard persona={financeTeams} href={link(financeTeams)} />
          <PersonaCard persona={accountants} href={link(accountants)} wide reverse />
        </ul>
      </div>
    </section>
  );
};

export default WhoItsFor;
