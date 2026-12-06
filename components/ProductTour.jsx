import { EYEBROW, H2, ON_DARK_ACCENT } from "@/components/features/shared";
import ProductPreview from "@/components/pages/solutions/ProductPreview";
import WorkflowTabs from "@/components/pages/solutions/WorkflowTabs";
import { GridBackdrop, INK_BAND } from "@/components/pages/styles";
import { COMING_2027_REMITTANCES, LIVE_REMITTANCES } from "@/content/capabilities";
import { FEATURE_NAV } from "@/content/navigation";

/**
 * The platform, as a workflow: one tab per product, each with a drawing of
 * its screen (example figures) and a link to its page.
 */
const steps = [
  {
    product: "payroll",
    title: "Run payroll",
    body: "Run payroll for your whole workforce on every cycle, with gross-to-net worked out for each employee and payslips sent automatically.",
  },
  {
    product: "statutory-compliance",
    title: `Remit ${LIVE_REMITTANCES}`,
    body: `${LIVE_REMITTANCES} are calculated on each payroll run, remitted to the right authority and filed, with a full audit trail. ${COMING_2027_REMITTANCES} are coming in 2027.`,
  },
  {
    product: "vendor-payments",
    title: "Pay vendors",
    body: "Pay suppliers and service providers straight from the ledger. Every payment is linked to its invoice, its cost code and its withholding tax.",
  },
  {
    product: "contractor-payments",
    title: "Pay contractors",
    // TODO(selim): confirm USDC payouts are live.
    body: "Pay contractors, remote hires and diaspora professionals in naira or USDC, recorded on the same ledger as everything else.",
  },
  {
    product: "expense-management",
    title: "Approve expenses",
    body: "Capture expenses with receipts, route them for approval, apply your spend policy and reimburse employees without leaving the ledger.",
  },
  {
    product: "asset-management",
    title: "Track assets",
    body: "Keep one register of company assets, record depreciation, see who holds what and log every disposal, tied to the same ledger.",
  },
];

const ProductTour = () => {
  return (
    <section id="product" aria-labelledby="product-heading" className={`relative overflow-hidden px-6 py-24 md:py-32 ${INK_BAND}`}>
      <GridBackdrop tone="dark" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-[32rem] w-[32rem] rounded-full bg-primary/20 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <p className={`${EYEBROW} ${ON_DARK_ACCENT}`}>Platform</p>
            <h2 id="product-heading" className={`${H2} mt-5 text-white`}>
              A single operating layer for every outgoing <span className={ON_DARK_ACCENT}>payment.</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-base leading-relaxed text-white/70">
            One record of everyone and everything you pay: staff, contractors, vendors and the authorities you remit to.
            The money moves, the remittances go out, and the audit trail writes itself.
          </p>
        </div>
        <div className="mt-16">
          <WorkflowTabs
            tabs={steps.map((step) => ({
              key: step.product,
              title: step.title,
              body: step.body,
              link: { href: FEATURE_NAV[step.product].href, label: `Explore ${FEATURE_NAV[step.product].name}` },
              preview: <ProductPreview product={step.product} />,
            }))}
          />
        </div>
      </div>
    </section>
  );
};

export default ProductTour;
