import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import CalendlyButton from "@/components/CalendlyButton";

export const metadata = {
  title: "Pricing",
  alternates: { canonical: `${SITE_URL}/pricing` },
  // Linked from the main navigation, but not indexed yet and left out of the
  // sitemap and llms.txt (links still followed).
  robots: { index: false, follow: true },
  description:
    "Brigadely pricing: Starter, Growth and Scale plans for a financial OS for business. Flat transfer fees, pension remittance included and a 30-day free trial.",
};

const GREEN      = "#007a3d";
const GREEN_DARK = "#0B5E34";
const BONE       = "#F4EFE4";
const NEAR_BLACK = "#0e0e0e";
const BORDER     = { border: "1px solid #e5e7eb" };
const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

const PLANS = [
  { name: "Starter", range: "1 to 20 staff" },
  { name: "Growth",  range: "21 to 60 staff" },
  { name: "Scale",   range: "61 to 200 staff" },
];

/**
 * The plans table, in groups. Each row's `values` has one entry per plan, in
 * PLANS order; `span` is a single value that applies to every plan. `accent`
 * colours the values green, and `small` is for values that are words rather
 * than amounts.
 */
const FEE_GROUPS = [
  {
    heading: null,
    rows: [
      { label: "Platform fee", sub: "per business / month", values: ["₦20,000", "₦27,000", "₦45,000"] },
      { label: "Per employee paid", sub: "per employee / month", values: ["₦2,800", "₦2,500", "₦2,000"], accent: true },
      { label: "Team logins included", values: ["3", "8", "15"] },
      { label: "Each extra login", sub: "per login / month", values: ["₦2,500", "₦2,000", "₦1,500"] },
      { label: "Pay a year up front", values: ["Save 5%", "Save 7%", "Save 10%"], accent: true, small: true },
    ],
  },
  {
    heading: "Transaction fees",
    rows: [
      { label: "Each transfer out", sub: "per transfer, including each salary", values: ["₦70", "₦50", "₦30"] },
      {
        label: "Each payment in",
        sub: "one flat fee per payment into your wallet, however it arrives",
        values: ["₦200", "₦150", "₦110"],
      },
      {
        label: "Large transfers",
        sub: "a single transfer above ₦10 million",
        span: {
          value: "0.5% of the transfer, capped at ₦45,000",
          note: "Never applies to payroll, or to pension and PAYE remittance",
        },
      },
    ],
  },
  {
    heading: "Remittance",
    rows: [
      { label: "PAYE remittance", values: ["1 state", "All states and the FCT", "All states and the FCT"], small: true },
      { label: "Pension remittance", values: ["Included", "Included", "Included"], accent: true, small: true },
    ],
  },
];

const INCLUDED = [
  "Payroll in one approval, with payslips",
  "Pension remittance included on every plan",
  "PAYE remittance: one state on Starter; all states and the FCT on Growth and Scale",
  "Vendor and bill payments from your business wallet",
  "Expenses and staff claims",
  "A dedicated account number to fund your wallet",
  "Local support from our team in Nigeria",
  "30-day free trial on every plan",
  "Your price is locked: the price you sign up at is the price you keep",
];

function FeeRow({ row, shaded }) {
  return (
    <tr style={shaded ? { backgroundColor: "#f9fafb" } : undefined}>
      <th scope="row" className="p-4 text-left font-sans font-normal" style={BORDER}>
        <span className="block text-sm font-semibold text-gray-700">{row.label}</span>
        {row.sub && <span className="block text-xs text-gray-400">{row.sub}</span>}
      </th>
      {row.span ? (
        <td colSpan={PLANS.length} className="p-4 text-center font-sans" style={BORDER}>
          <p className="text-sm font-bold text-gray-900">{row.span.value}</p>
          <p className="text-xs font-semibold italic mt-0.5" style={{ color: GREEN }}>
            {row.span.note}
          </p>
        </td>
      ) : (
        row.values.map((value, i) => (
          <td key={PLANS[i].name} className="p-4 text-center font-sans" style={BORDER}>
            <span
              className={row.small ? "text-sm font-semibold" : "text-base font-bold"}
              style={{ color: row.accent ? GREEN : "#111827" }}
            >
              {value}
            </span>
          </td>
        ))
      )}
    </tr>
  );
}

export default function PricingPage() {
  return (
    <div className="bg-white min-h-screen">

      {/* Hero */}
      <div className="pt-36 pb-14 px-6" style={{ backgroundColor: BONE }}>
        <div className="max-w-3xl mx-auto">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.18em] mb-5 font-sans"
            style={{ color: GREEN }}
          >
            Pricing
          </p>
          <h1
            className="text-5xl lg:text-6xl text-gray-900 mb-6"
            style={{
              fontFamily: "var(--font-inter)",
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
            }}
          >
            Pricing &amp; <span style={{ color: GREEN }}>Plans</span>
          </h1>
          <p className="font-sans text-base text-gray-700 leading-relaxed mb-3 max-w-2xl">
            Brigadely is a financial OS for business. Each plan is a monthly platform fee and a fee
            for each employee you pay, with one flat fee for each transfer out and each payment in.{" "}
            <strong>
              Pension remittance is included on every plan, and the price you sign up at is the
              price you keep.
            </strong>
          </p>
          <p className="font-sans text-sm text-gray-400 italic">
            All prices are in Nigerian Naira (₦) and exclusive of 7.5% VAT.
          </p>
        </div>
      </div>

      {/* Pricing table */}
      <div className="px-6 py-16">
        <div className="max-w-5xl mx-auto">

          <p
            className="text-[11px] font-bold uppercase tracking-[0.18em] mb-6 font-sans"
            style={{ color: GREEN }}
          >
            Plans
          </p>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse" style={BORDER}>
              <caption className="sr-only">
                Brigadely plans and fees, in Nigerian Naira, excluding VAT
              </caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="p-4 text-left font-sans w-[31%]"
                    style={{ border: "1px solid #e5e7eb", backgroundColor: GREEN_DARK }}
                  >
                    <span className="text-xs font-bold uppercase tracking-widest text-green-200">
                      Plan
                    </span>
                  </th>
                  {PLANS.map((plan) => (
                    <th
                      key={plan.name}
                      scope="col"
                      className="p-4 text-center"
                      style={{ border: "1px solid #1a6e3a", backgroundColor: GREEN_DARK }}
                    >
                      <span className="block font-bold text-white font-sans text-base">{plan.name}</span>
                      <span className="block text-xs font-sans font-normal mt-0.5 text-green-200">{plan.range}</span>
                    </th>
                  ))}
                </tr>
              </thead>

              {FEE_GROUPS.map((group) => (
                <tbody key={group.heading ?? "plan"}>
                  {group.heading && (
                    <tr>
                      <th
                        scope="rowgroup"
                        colSpan={PLANS.length + 1}
                        className="px-4 py-3 text-left text-xs font-bold uppercase tracking-widest font-sans"
                        style={{ backgroundColor: "#dcefe0", color: GREEN }}
                      >
                        {group.heading}
                      </th>
                    </tr>
                  )}
                  {group.rows.map((row, i) => (
                    <FeeRow key={row.label} row={row} shaded={i % 2 === 1} />
                  ))}
                </tbody>
              ))}
            </table>
          </div>

          <p className="font-sans text-sm text-gray-700 mt-5">
            More than 200 staff?{" "}
            <CalendlyButton
              className={`font-sans text-sm font-semibold bg-transparent border-none p-0 cursor-pointer rounded-sm underline-offset-4 hover:underline ${FOCUS_RING}`}
              style={{ color: GREEN }}
            >
              Talk to us.
            </CalendlyButton>
          </p>

          {/* Choosing a plan */}
          <p className="font-sans text-sm text-gray-600 leading-relaxed mt-8">
            <strong>Choosing a plan:</strong> plans are set by team size, and the{" "}
            <strong>per-employee rate falls at each level</strong>, so larger teams pay less per head.
          </p>

          {/* Worked example callout */}
          <div
            className="mt-6 rounded-lg p-5"
            style={{ backgroundColor: "#fffbeb", border: "1px solid #fcd34d" }}
          >
            <p
              className="text-[10px] font-bold uppercase tracking-widest mb-3 font-sans"
              style={{ color: "#d97706" }}
            >
              Worked Example
            </p>
            <p className="font-sans text-sm text-gray-700 leading-relaxed">
              A <strong>Growth</strong> business with <strong>40 employees</strong> and{" "}
              <strong>2 team logins</strong> pays ₦27,000 platform fee + ₦100,000 (40 × ₦2,500) ={" "}
              <strong>₦127,000 a month</strong>, plus ₦2,000 in transfer fees to pay 40 salaries
              (40 × ₦50). That&apos;s <strong>₦129,000 a month</strong> before VAT, with pension and
              PAYE remittance included.
            </p>
          </div>
        </div>
      </div>

      {/* What every plan includes */}
      <div className="px-6 py-16" style={{ backgroundColor: BONE }}>
        <div className="max-w-5xl mx-auto">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.18em] mb-8 font-sans"
            style={{ color: GREEN }}
          >
            What Every Plan Includes
          </p>
          <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-start gap-3 font-sans text-sm text-gray-700">
                <span
                  className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                  style={{ backgroundColor: GREEN }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="font-sans text-sm text-gray-500 mt-8">
            NHF and NSITF remittance: coming in 2027
          </p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="py-20 px-6 text-center" style={{ backgroundColor: NEAR_BLACK }}>
        <div className="max-w-xl mx-auto">
          <h2
            className="text-4xl text-white mb-4"
            style={{
              fontFamily: "var(--font-inter)",
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: "-0.025em",
            }}
          >
            Not sure which plan is right for you?
          </h2>
          <p className="text-gray-400 font-sans text-sm leading-relaxed mb-8">
            Start your 30-day free trial today, or talk to us and we will walk you through
            the right fit for your team size and budget.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="https://app.brigadely.com/signup" target="_blank">
              <button
                className="px-8 py-3.5 rounded-full font-semibold font-sans text-white text-sm transition duration-200 hover:opacity-90"
                style={{ backgroundColor: GREEN }}
              >
                Start free - 30 days
              </button>
            </Link>
            <CalendlyButton className="border border-white/20 text-white px-8 py-3.5 rounded-full font-semibold font-sans text-sm hover:border-white/50 transition duration-200 bg-transparent cursor-pointer" />
          </div>
        </div>
      </div>

    </div>
  );
}
