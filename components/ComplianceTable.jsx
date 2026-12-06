import React from "react";

import { COMING_2027_REMITTANCES, LIVE_REMITTANCES, OBLIGATIONS } from "@/content/capabilities";
import { BRAND_GREEN, BRAND_GREEN_DARK } from "@/lib/brand";

const GREEN = BRAND_GREEN;
const BONE = "#F4EFE4";

// Statuses come from content/capabilities.ts; obligations not confirmed there (ITF) are left out.
const AUTHORITY = {
  paye: { authority: "State Internal Revenue Service", scope: "All employees" },
  pension: { authority: "PenCom-approved PFAs", scope: "Employer and employee contributions" },
  nhf: { authority: "FMBN", scope: "Eligible employees" },
  nsitf: { authority: "NSITF", scope: "Employers" },
  itf: { authority: "Industrial Training Fund", scope: "Employers with five or more staff" },
};
const rows = OBLIGATIONS.filter((o) => o.status !== "unconfirmed").map((o) => ({
  deduction: o.name,
  full: o.fullName,
  ...AUTHORITY[o.id],
  status: o.status === "live" ? "Live" : "Coming in 2027",
}));

/** Shown on the home page only when uncommented there (app/(frontend)/page.jsx). */
const StatusBadge = ({ status }) => {
  if (status === "Live") {
    return (
      <span
        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
        style={{ backgroundColor: "#e0f3ec", color: BRAND_GREEN_DARK }}
      >
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: GREEN }} />
        Live
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 text-gray-500">
      <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
      {status}
    </span>
  );
};

const ComplianceTable = () => {
  return (
    <section id="compliance" className="bg-white py-24 px-4">
      <div className="container mx-auto">

        {/* Eyebrow + Headline */}
        <div className="flex flex-col items-center text-center mb-12">
          <p
            className="font-sans text-[11px] font-bold tracking-[0.18em] uppercase mb-6"
            style={{ color: GREEN }}
          >
            Compliance
          </p>
          <h2
            className="text-4xl md:text-5xl text-[#111111] max-w-2xl mb-6"
            style={{
              fontFamily: "var(--font-inter)",
              fontWeight: 900,
              lineHeight: 0.93,
              letterSpacing: "-0.025em",
            }}
          >
            Every statutory obligation, on one{" "}
            <span style={{ color: GREEN }}>ledger.</span>
          </h2>
          <p className="font-sans text-base text-gray-500 leading-relaxed max-w-md">
            Brigadely calculates, deducts, remits and files {LIVE_REMITTANCES} on
            each payroll run, with an audit trail for every filing.{" "}
            {COMING_2027_REMITTANCES} are coming in 2027.
          </p>
        </div>

        {/* Table card */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          {/* Table header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-gray-100 bg-gray-50">
            <div className="col-span-2 font-sans text-xs font-bold text-gray-500 uppercase tracking-wider">
              Deduction
            </div>
            <div className="col-span-4 font-sans text-xs font-bold text-gray-500 uppercase tracking-wider">
              Authority
            </div>
            <div className="col-span-4 font-sans text-xs font-bold text-gray-500 uppercase tracking-wider hidden md:block">
              Applies to
            </div>
            <div className="col-span-2 font-sans text-xs font-bold text-gray-500 uppercase tracking-wider">
              Status
            </div>
          </div>

          {/* Table rows */}
          {rows.map((row, i) => (
            <div
              key={row.deduction}
              className={`grid grid-cols-12 gap-4 px-6 py-5 items-center ${
                i < rows.length - 1 ? "border-b border-gray-100" : ""
              }`}
            >
              <div className="col-span-2">
                <span
                  className="font-sans text-sm font-black text-[#111111]"
                  style={{ letterSpacing: "-0.01em" }}
                >
                  {row.deduction}
                </span>
                <div className="font-sans text-[10px] text-gray-500 mt-0.5">{row.full}</div>
              </div>
              <div className="col-span-4 font-sans text-sm text-gray-700">{row.authority}</div>
              <div className="col-span-4 font-sans text-sm text-gray-500 hidden md:block">{row.scope}</div>
              <div className="col-span-2">
                <StatusBadge status={row.status} />
              </div>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <p className="font-sans text-xs text-gray-500 mt-5">
          Payroll disbursed in NGN.
        </p>

      </div>
    </section>
  );
};

export default ComplianceTable;
