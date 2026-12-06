import Cta from "@/components/cta/Cta";
import { cn } from "@/lib/utils";

type BlogCTAProps = {
  /** Outer spacing, adjusted by each page to sit well with its neighbours. */
  className?: string;
};

/** The closing band on /blog and every article: the same deep green call to action as the other pages. */
export default function BlogCTA({ className }: BlogCTAProps) {
  return (
    <div className={cn("px-3 lg:px-4", className)}>
      <Cta
        stage="decision"
        tone="dark"
        placement="blog-end"
        heading="Every payment out of your business, on one ledger."
        body="Start with payroll and compliance. Add vendor payments, expenses and cross-border payouts as you grow. Every payment tracked, every obligation met."
        lead="creative-director"
        className="mx-auto max-w-[88rem]"
      />
    </div>
  );
}
