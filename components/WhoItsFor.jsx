import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { EYEBROW, FOCUS_RING, H2 } from "@/components/features/shared";
import { GLASS_PILL } from "@/components/pages/styles";
import { LIVE_REMITTANCES } from "@/content/capabilities";
import { STOCK_IMAGES } from "@/content/stockImages";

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
    image: STOCK_IMAGES.founders,
    pill: "Payroll approved • 24 payslips",
    solution: "/solutions/founders",
    linkLabel: "Brigadely for founders",
  },
  {
    label: "CFOs & finance leads",
    headline: "Every payment, accounted for.",
    copy: "Own the full picture: every payment leaving the business, to staff, vendors and statutory bodies, recorded and auditable on one ledger.",
    benefits: ["All outgoing payments on one ledger", "Payment status for every pay period", "Audit trail for every statutory filing"],
    image: STOCK_IMAGES["finance-teams"],
    pill: "Supplier invoice INV-0142 • Paid",
    solution: "/solutions/finance-teams",
    linkLabel: "Brigadely for finance leads",
  },
  {
    label: "Finance & accounting teams",
    headline: "Close your books faster.",
    copy: "A full statutory deduction ledger and clean audit trails across every pay period, so month-end close is never a scramble.",
    benefits: ["Deduction ledger exportable by pay period", `Remittance status for ${LIVE_REMITTANCES}`, "Audit-ready records for every filing"],
    image: STOCK_IMAGES["hr-teams"],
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
    image: STOCK_IMAGES["accounting-firms"],
    pill: "4 clients • One login",
    solution: "/solutions/accounting-firms",
    linkLabel: "Brigadely for accounting firms",
  },
];

/** A drawn tick (no icon library, no circle). */
const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-primary" fill="none">
    <path d="M3 8.5l3 3L13 4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WhoItsFor = ({ solutionHrefs = [] }) => {
  const published = new Set(solutionHrefs);
  return (
    <section id="who" aria-labelledby="who-heading" className="scroll-mt-24 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <p className={`${EYEBROW} text-primary-dark`}>Who it&apos;s for</p>
            <h2 id="who-heading" className={`${H2} mt-5 text-[#111111]`}>
              Built for every operator <span className="text-primary">running a business.</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-base leading-relaxed text-gray-600">
            Whoever signs off the payments, Brigadely gives them the same ledger and the same record.
          </p>
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-2">
          {personas.map((persona) => {
            const href = published.has(persona.solution) ? persona.solution : null;
            return (
              <li key={persona.label} className="group flex flex-col overflow-hidden rounded-[28px] border border-gray-200 bg-white">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E9E2D3]">
                  <Image
                    src={persona.image.src}
                    alt={persona.image.alt}
                    fill
                    sizes="(min-width: 1152px) 35rem, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
                  />
                  <p aria-hidden="true" className={`${GLASS_PILL} absolute bottom-4 left-4 tabular-nums`}>
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {persona.pill}
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-9">
                  <p className={`${EYEBROW} text-primary-dark`}>{persona.label}</p>
                  <h3 className="mt-4 font-sans text-2xl font-black leading-tight tracking-[-0.02em] text-[#111111] md:text-[1.75rem]">
                    {persona.headline}
                  </h3>
                  <p className="mt-4 font-sans text-[15px] leading-relaxed text-gray-600">{persona.copy}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-gray-100 pt-6">
                    {persona.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 font-sans text-sm leading-relaxed text-[#111111]">
                        <Tick />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  {href && (
                    <Link
                      href={href}
                      className={`mt-7 inline-flex items-center gap-1.5 self-start rounded-sm font-sans text-sm font-semibold text-primary-dark hover:underline ${FOCUS_RING}`}
                    >
                      {persona.linkLabel} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default WhoItsFor;
