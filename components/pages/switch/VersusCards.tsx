import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import DemoLink from "@/components/cta/DemoLink";
import { BUTTON_ON_DARK } from "@/components/pages/styles";
import { formatPostDate } from "@/lib/blog/format";
import type { ComparisonCard } from "@/lib/pages/queries";
import { cn } from "@/lib/utils";
import type { Media } from "@/payload-types";

/** The other side's colour: the brand accents in turn. */
const TINTS = ["bg-josh-light", "bg-kim-light", "bg-bud-light"];

/** The picture for a competitor page: the two names side by side. Fills its (sized) parent. */
export function VersusCover({ competitor, logo, tint = 0, className }: { competitor: string; logo?: Media | null; tint?: number; className?: string }) {
  return (
    <div className={cn("relative grid grid-cols-2", className)}>
      <div className="grid place-items-center bg-brand-900 px-8">
        <Image src="/img/logo1.png" alt="" width={1334} height={341} sizes="200px" className="h-auto w-full max-w-[7.5rem] brightness-0 invert" />
      </div>
      <div className={cn("grid place-items-center px-8", TINTS[tint % TINTS.length])}>
        {logo?.url ? (
          <Image src={logo.url} alt="" width={logo.width ?? 240} height={logo.height ?? 60} sizes="200px" className="h-auto max-h-10 w-full max-w-[7.5rem] object-contain" />
        ) : (
          <span aria-hidden="true" className="text-center font-sans text-lg font-bold leading-tight text-ink">
            {competitor}
          </span>
        )}
      </div>
      <span aria-hidden="true" className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white font-sans text-sm font-semibold text-ink">
        vs
      </span>
    </div>
  );
}

/** A card for each competitor page, like a list of articles, then one for everybody else. */
export default function VersusCards({ pages }: { pages: readonly ComparisonCard[] }) {
  return (
    <ul className={cn("grid gap-6 md:grid-cols-2", pages.length > 1 && "lg:grid-cols-3")}>
      {pages.map((page, index) => (
        <li key={page.slug} className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-colors focus-within:border-ink hover:border-ink">
          <VersusCover competitor={page.competitor} logo={page.logo} tint={index} className="h-52" />
          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <h3 className="font-sans text-xl font-semibold leading-[1.3] text-ink">
              {/* The whole card is the link. */}
              <Link href={`/switch/${page.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                {page.title}
              </Link>
            </h3>
            <p className="mt-2 line-clamp-3 font-sans text-[15px] leading-[1.55] text-gray-600">{page.summary}</p>
            <p className="mt-auto flex items-center justify-between gap-4 pt-6 font-sans text-sm text-gray-600">
              {page.checkedOn && <span>Facts checked {formatPostDate(page.checkedOn)}</span>}
              <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-ink transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </p>
          </div>
        </li>
      ))}
      <li className="flex flex-col justify-between gap-10 rounded-2xl bg-ink p-7 sm:p-8">
        <div>
          <h3 className="font-sans text-2xl font-semibold leading-[1.3] text-white">Using something else?</h3>
          <p className="mt-3 max-w-[36ch] font-sans text-[15px] leading-[1.55] text-white/75">
            Tell us what you run payroll and payments on today, and we&apos;ll walk you through the difference.
          </p>
        </div>
        <DemoLink className={cn(BUTTON_ON_DARK, "self-start")} />
      </li>
    </ul>
  );
}
