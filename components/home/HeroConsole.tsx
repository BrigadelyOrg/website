import Photo from "@/components/pages/Photo";
import ProductScreen from "@/components/pages/ProductScreen";
import { GLASS, GLASS_PILL, StateDot } from "@/components/pages/styles";
import { PILLS } from "@/content/exampleLedger";
import { cn } from "@/lib/utils";

/** The home page hero's picture: the ledger in a frosted window, with two things that just happened on it. */
export default function HeroConsole() {
  return (
    <div className="relative">
      <div className={cn(GLASS, "p-2")}>
        <ProductScreen name="ledger-wide" phone="ledger" priority sizes="(min-width: 1280px) 41rem, (min-width: 960px) 50vw, 100vw" />
      </div>
      <p aria-hidden="true" className={cn(GLASS_PILL, "absolute -top-4 right-6 sm:right-10")}>
        <StateDot />
        {PILLS.paye}
      </p>
      <p aria-hidden="true" className={cn(GLASS_PILL, "absolute -bottom-6 right-4 py-2 pl-2 sm:right-10")}>
        {/* The two people who approved it. */}
        <span className="flex -space-x-2">
          {(["cfo", "founder-portrait"] as const).map((name) => (
            <span key={name} className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-white bg-gray-100">
              <Photo name={name} alt="" sizes="52px" aspect={1} className="scale-[1.6]" />
            </span>
          ))}
        </span>
        {PILLS.payroll}
      </p>
    </div>
  );
}
