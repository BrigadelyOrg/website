import Link from "next/link";

import { glossaryFeatureCallout } from "@/content/glossaryFeatureMap";
import { FEATURE_NAV, type FeatureSlug } from "@/content/navigation";
import { cn } from "@/lib/utils";

/**
 * A small card under a glossary definition pointing to the matching product
 * page (content/glossaryFeatureMap.ts). Renders nothing for unmapped terms.
 */
export default function GlossaryFeatureCallout({ slug, product, className }: { slug: string; product?: string | null; className?: string }) {
  // A product chosen in the CMS (Related product page) wins over the standard mapping.
  const chosen = product && product in FEATURE_NAV ? FEATURE_NAV[product as FeatureSlug] : null;
  const callout = chosen
    ? { href: chosen.href, heading: `See how Brigadely handles ${chosen.name.toLowerCase()}`, linkText: `See ${chosen.name}` }
    : glossaryFeatureCallout(slug);
  if (!callout) return null;

  return (
    <aside
      aria-labelledby="glossary-feature-callout-heading"
      className={cn("flex items-start gap-4 rounded-2xl border border-gray-200 border-l-4 border-l-primary bg-white p-5 sm:items-center sm:p-6", className)}
    >
      <div className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <p id="glossary-feature-callout-heading" className="font-sans text-base font-bold leading-snug text-[#111111]">
          {callout.heading}
        </p>
        <Link
          href={callout.href}
          className="mt-1.5 inline-flex shrink-0 items-center gap-1.5 rounded-sm font-sans text-sm font-semibold text-primary-dark transition-colors hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:mt-0"
        >
          {callout.linkText} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </aside>
  );
}
