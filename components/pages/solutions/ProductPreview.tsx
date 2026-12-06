import type { ReactNode } from "react";

import type { FeatureSlug } from "@/content/navigation";
import { cn } from "@/lib/utils";

/**
 * Small drawings of Brigadely screens, one per product, for the solution
 * pages' hero and workflow band. They are illustrations: the figures are
 * examples (and say so), chosen to add up, and every status shown is something
 * the product does today. NHF, NSITF and ITF appear only as "from 2027"
 * (content/capabilities.ts).
 */

/** One set of example figures, shared by the hero ledger and the previews so they agree. */
const EXAMPLE = {
  staff: 24,
  gross: "₦7,200,000",
  paye: "₦612,400",
  pensionEmployee: "₦460,800",
  pensionTotal: "₦1,036,800",
  net: "₦6,126,800",
  statutoryTotal: "₦1,649,200",
  contractorInvoice: "₦850,000",
  contractorWht: "₦42,500",
  contractorPaid: "₦807,500",
  usdc: "500.00 USDC",
  claim: "₦38,500",
  supplierInvoice: "₦1,240,000",
  supplierWht: "₦62,000",
  supplierPaid: "₦1,178,000",
  assetCost: "₦1,450,000",
  depreciation: "₦40,278",
  bookValue: "₦1,248,611",
} as const;

type Tone = "green" | "ink" | "muted" | "amber";

const TONES: Record<Tone, string> = {
  green: "bg-brand-mint text-primary-dark",
  ink: "bg-[#111111] text-white",
  muted: "bg-gray-100 text-gray-600",
  amber: "bg-[#FBF1D6] text-[#7A5C0E]",
};

/** A status tag inside a drawing. */
export function Status({ tone = "green", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center rounded-full px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.08em]", TONES[tone])}>
      {children}
    </span>
  );
}

/** The frame every drawing sits in: a title bar, the body, and the "example figures" note. */
function Frame({ title, meta, note = "Example figures", children }: { title: string; meta?: string; note?: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white font-sans text-[#111111] shadow-[0_1px_0_rgba(17,17,17,0.04)]">
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-4 py-3">
        <p className="text-[13px] font-bold">{title}</p>
        {meta && <p className="text-[11px] font-medium tabular-nums text-gray-600">{meta}</p>}
      </div>
      <div className="px-4 py-3">{children}</div>
      <p className="border-t border-gray-100 px-4 py-2 text-[10px] font-medium text-gray-600">{note}</p>
    </div>
  );
}

/** A label and an amount on one line. */
function Line({ label, value, strong, sub }: { label: string; value: ReactNode; strong?: boolean; sub?: string }) {
  return (
    <div className={cn("flex items-baseline justify-between gap-4 py-2", strong && "mt-1 border-t border-dashed border-gray-200 pt-3")}>
      <span className={cn("min-w-0 text-[13px]", strong ? "font-bold" : "text-gray-700")}>
        {label}
        {sub && <span className="block text-[11px] text-gray-600">{sub}</span>}
      </span>
      <span className={cn("whitespace-nowrap text-[13px] tabular-nums", strong ? "font-black" : "font-semibold")}>{value}</span>
    </div>
  );
}

/** A tick in a step list (drawn, not an icon). */
function Step({ label, detail, done = true }: { label: string; detail: string; done?: boolean }) {
  return (
    <li className="flex items-start gap-3 py-2">
      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[5px] border",
          done ? "border-primary bg-primary" : "border-gray-300 bg-white",
        )}
      >
        {done && (
          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
            <path d="M2.5 6.2l2.2 2.2L9.5 3.6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span className="text-[13px]">
        <span className="font-semibold">{label}</span>
        <span className="block text-[11px] text-gray-600">{detail}</span>
      </span>
    </li>
  );
}

const PREVIEWS: Record<FeatureSlug, () => ReactNode> = {
  payroll: () => (
    <Frame title="Payroll run" meta={`${EXAMPLE.staff} staff`}>
      <Line label="Gross pay" value={EXAMPLE.gross} />
      <Line label="PAYE" value={`−${EXAMPLE.paye}`} />
      <Line label="Pension, employee share" value={`−${EXAMPLE.pensionEmployee}`} />
      <Line label="Net pay" value={EXAMPLE.net} strong />
      <div className="mt-2 flex flex-wrap gap-1.5 pb-1">
        <Status>Approved</Status>
        <Status tone="muted">{EXAMPLE.staff} payslips sent</Status>
      </div>
    </Frame>
  ),
  "statutory-compliance": () => (
    <Frame title="Remittances" meta="This month">
      <div className="divide-y divide-gray-100">
        <div className="flex items-center justify-between gap-3 py-2.5">
          <span className="text-[13px] font-semibold">
            PAYE
            <span className="block text-[11px] font-normal text-gray-600">State Internal Revenue Service</span>
          </span>
          <span className="text-right">
            <span className="block whitespace-nowrap text-[13px] font-semibold tabular-nums">{EXAMPLE.paye}</span>
            <Status>Remitted & filed</Status>
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 py-2.5">
          <span className="text-[13px] font-semibold">
            Pension
            <span className="block text-[11px] font-normal text-gray-600">Employee and employer, to each PFA</span>
          </span>
          <span className="text-right">
            <span className="block whitespace-nowrap text-[13px] font-semibold tabular-nums">{EXAMPLE.pensionTotal}</span>
            <Status>Remitted & filed</Status>
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 py-2.5">
          <span className="text-[13px] font-semibold text-gray-600">NHF, NSITF and ITF</span>
          <Status tone="muted">From 2027</Status>
        </div>
      </div>
    </Frame>
  ),
  "contractor-payments": () => (
    <Frame title="Contractor payout" meta="Invoice CT-0318">
      <Line label="Invoice" value={EXAMPLE.contractorInvoice} />
      <Line label="Withholding tax" value={`−${EXAMPLE.contractorWht}`} />
      <Line label="Paid in naira" value={EXAMPLE.contractorPaid} strong />
      <div className="mt-2 flex items-center justify-between gap-3 rounded-lg bg-gray-50 px-3 py-2.5">
        <span className="text-[12px] font-semibold">
          Cross-border payout
          <span className="block text-[11px] font-normal text-gray-600">Contractor abroad</span>
        </span>
        <span className="text-right text-[12px] font-semibold tabular-nums">
          {EXAMPLE.usdc}
          <span className="mt-0.5 block">
            <Status>Settled</Status>
          </span>
        </span>
      </div>
    </Frame>
  ),
  "expense-management": () => (
    <Frame title="Expense claim" meta={EXAMPLE.claim}>
      <p className="pb-1 pt-1 text-[13px] font-semibold">
        Fuel and tolls, client visit
        <span className="block text-[11px] font-normal text-gray-600">Receipt attached</span>
      </p>
      <ol className="mt-1 border-t border-gray-100 pt-1">
        <Step label="Submitted" detail="By the employee, with the receipt" />
        <Step label="Approved" detail="By their line manager" />
        <Step label="Reimbursed" detail="Paid and recorded on the ledger" />
      </ol>
    </Frame>
  ),
  "vendor-payments": () => (
    <Frame title="Supplier invoice" meta="INV-0142">
      <ol className="grid grid-cols-3 gap-1.5 pb-2 pt-1">
        {["Purchase order", "Goods received", "Invoice"].map((label) => (
          <li key={label} className="rounded-lg bg-brand-mint/70 px-2 py-2 text-center text-[11px] font-semibold leading-tight text-primary-dark">
            {label}
            <span className="sr-only"> matched</span>
          </li>
        ))}
      </ol>
      <Line label="Invoice" value={EXAMPLE.supplierInvoice} />
      <Line label="Withholding tax" value={`−${EXAMPLE.supplierWht}`} />
      <Line label="Paid" value={EXAMPLE.supplierPaid} strong />
    </Frame>
  ),
  "asset-management": () => (
    <Frame title="Asset register" meta="Month 5 of 36">
      <p className="pb-1 pt-1 text-[13px] font-semibold">
        Laptop, finance team
        <span className="block text-[11px] font-normal text-gray-600">Straight-line depreciation</span>
      </p>
      <Line label="Cost" value={EXAMPLE.assetCost} />
      <Line label="Depreciation this month" value={EXAMPLE.depreciation} />
      <Line label="Book value" value={EXAMPLE.bookValue} strong />
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-gray-100" aria-hidden="true">
        <div className="h-full w-[14%] rounded-full bg-primary" />
      </div>
    </Frame>
  ),
};

/** The drawing for a product, or a plain ledger extract when the item has no product. */
export default function ProductPreview({ product }: { product?: FeatureSlug | null }) {
  if (product && PREVIEWS[product]) return <>{PREVIEWS[product]()}</>;
  return (
    <Frame title="Ledger" meta="This month">
      <Line label="Salaries" value={`−${EXAMPLE.net}`} />
      <Line label="PAYE and pension" value={`−${EXAMPLE.statutoryTotal}`} />
      <Line label="Suppliers" value={`−${EXAMPLE.supplierPaid}`} />
    </Frame>
  );
}

/** The hero's ledger lines, one per product on the page, in page order. */
export const LEDGER_LINES: Record<FeatureSlug, { label: string; detail: string; amount: string; status: string }> = {
  payroll: { label: "Salaries", detail: `${EXAMPLE.staff} staff, one approval`, amount: `−${EXAMPLE.net}`, status: "Paid" },
  "statutory-compliance": { label: "PAYE and pension", detail: "To the state IRS and each PFA", amount: `−${EXAMPLE.statutoryTotal}`, status: "Filed" },
  "contractor-payments": { label: "Contractor payout", detail: "Withholding tax deducted", amount: `−${EXAMPLE.contractorPaid}`, status: "Paid" },
  "expense-management": { label: "Expense claim", detail: "Approved by a line manager", amount: `−${EXAMPLE.claim}`, status: "Reimbursed" },
  "vendor-payments": { label: "Supplier invoice", detail: "Matched to order and delivery", amount: `−${EXAMPLE.supplierPaid}`, status: "Paid" },
  "asset-management": { label: "Depreciation", detail: "Laptop, month 5 of 36", amount: EXAMPLE.depreciation, status: "Posted" },
};

export const HERO_PILLS = {
  paye: `PAYE remitted • ${EXAMPLE.paye}`,
  payroll: `Payroll approved • ${EXAMPLE.staff} payslips`,
} as const;

/** The partner design's drawing: one firm, several client businesses, each at a different step. */
export function ClientsPreview() {
  const clients = [
    { name: "Oak Foods Ltd", detail: "42 staff · Payroll run", status: "Approved", tone: "green" as const },
    { name: "Hilltop School", detail: "31 staff · PAYE and pension", status: "Filed", tone: "green" as const },
    { name: "Riverside Clinic", detail: "18 staff · Payroll run", status: "For review", tone: "amber" as const },
    { name: "Northgate Logistics", detail: "57 staff · Supplier invoices", status: "Paid", tone: "green" as const },
  ];
  return (
    <Frame title="Clients" meta="4 businesses" note="Example clients">
      <ul className="divide-y divide-gray-100">
        {clients.map((client) => (
          <li key={client.name} className="flex items-center justify-between gap-3 py-2.5">
            <span className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#F4EFE4] text-[11px] font-black text-[#111111]"
              >
                {client.name
                  .split(" ")
                  .slice(0, 2)
                  .map((word) => word[0])
                  .join("")}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-semibold">{client.name}</span>
                <span className="block truncate text-[11px] text-gray-600">{client.detail}</span>
              </span>
            </span>
            <Status tone={client.tone}>{client.status}</Status>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
