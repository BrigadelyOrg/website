import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { BODY, FOCUS_RING, H2 } from "@/components/features/shared";
import { ACCENT_STYLES, PRODUCT_ACCENT, type Accent } from "@/content/categories";
import { FEATURE_NAV, type FeatureSlug } from "@/content/navigation";
import { cn } from "@/lib/utils";
import type { Media } from "@/payload-types";

import ComparisonMark, { type Mark } from "./ComparisonMark";

/** One line of a comparison: a mark for each side and, on competitor pages, the facts behind it. */
export type VersusRow = {
  criterion: string;
  brigadely?: string | null;
  brigadelyMark?: Mark | null;
  other?: string | null;
  otherMark?: Mark | null;
};

type VersusSectionProps = {
  id: string;
  index: number;
  label: string;
  /** Defaults to the label. */
  heading?: string | null;
  body?: string | null;
  /** Links to its page and sets the colour. */
  product?: FeatureSlug | null;
  /** The other side's name, and its logo if there is one. */
  other: string;
  otherLogo?: Media | null;
  rows: readonly VersusRow[];
};

const ACCENTS: Accent[] = ["kim", "josh", "bud"];

/**
 * A numbered part of a comparison: the point on the left, which stays in view
 * while the table on the right scrolls past, with Brigadely's column in the
 * category's colour.
 */
export default function VersusSection({ id, index, label, heading, body, product, other, otherLogo, rows }: VersusSectionProps) {
  const accent = product ? PRODUCT_ACCENT[product] : ACCENTS[index % ACCENTS.length];
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 px-6 py-12 md:py-16">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="flex items-center gap-3 font-sans text-[15px] font-semibold text-ink">
            <span
              aria-hidden="true"
              className={cn("grid h-7 w-7 place-items-center rounded-md text-sm tabular-nums", ACCENT_STYLES[accent].fill, accent === "kim" ? "text-white" : "text-ink")}
            >
              {index + 1}
            </span>
            {heading ? label : <span className="sr-only">Part {index + 1}</span>}
          </p>
          <h2 id={`${id}-heading`} className={cn(H2, "mt-5 text-ink md:text-[2.25rem] md:leading-[1.18]")}>
            {heading || label}
          </h2>
          {body && <p className={cn(BODY, "mt-4 max-w-[44ch] text-lg")}>{body}</p>}
          {product && (
            <Link href={FEATURE_NAV[product].href} className={cn("mt-6 inline-flex items-center gap-1.5 rounded-sm font-sans text-[15px] font-semibold text-primary-dark hover:underline", FOCUS_RING)}>
              Explore {FEATURE_NAV[product].name} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          )}
        </div>
        <VersusTable caption={`${label}: Brigadely compared with ${other}`} accent={accent} other={other} otherLogo={otherLogo} rows={rows} />
      </div>
    </section>
  );
}

/**
 * Marks only when no row has words. With words, each row becomes a card below
 * md, where the header is for screen readers and each cell has its own label.
 */
function VersusTable({ caption, accent, other, otherLogo, rows }: { caption: string; accent: Accent; other: string; otherLogo?: Media | null; rows: readonly VersusRow[] }) {
  const words = rows.some((row) => row.brigadely || row.other);
  const ours = ACCENT_STYLES[accent].soft;
  const cell = words ? "px-5 py-5 text-left align-top max-md:rounded-lg max-md:p-4" : "px-2 py-6 text-center align-middle";
  const line = "border-t border-gray-200";
  return (
    <div className={cn("rounded-2xl border border-gray-200 bg-white p-3 sm:p-5", words && "max-md:border-0 max-md:p-0")}>
      <table className={cn("w-full border-separate border-spacing-0 font-sans text-[15px] leading-[1.55]", words && "max-md:block")}>
        <caption className="sr-only">{caption}</caption>
        <thead className={cn(words && "max-md:sr-only")}>
          <tr>
            <th scope="col">
              <span className="sr-only">What</span>
            </th>
            <th scope="col" className={cn("rounded-t-xl py-5", ours, words ? "w-[36%] px-5 text-left" : "w-[30%] px-2 sm:w-[11rem]")}>
              <Image src="/img/logo1.png" alt="Brigadely" width={1334} height={341} sizes="120px" className={cn("w-auto", words ? "h-6" : "mx-auto h-4 sm:h-6")} />
            </th>
            <th scope="col" className={cn("py-5 text-sm font-semibold text-gray-600 sm:text-[15px]", words ? "w-[36%] px-5 text-left" : "w-[26%] px-2 sm:w-[11rem]")}>
              {otherLogo?.url ? (
                <Image src={otherLogo.url} alt={other} width={otherLogo.width ?? 240} height={otherLogo.height ?? 60} sizes="140px" className="h-6 w-auto max-w-[9rem] object-contain object-left" />
              ) : (
                other
              )}
            </th>
          </tr>
        </thead>
        <tbody className={cn(words && "max-md:block max-md:divide-y max-md:divide-gray-200 max-md:border-y max-md:border-gray-200")}>
          {rows.map((row, i) => {
            const last = i === rows.length - 1;
            return (
              <tr key={row.criterion} className={cn(words && "max-md:grid max-md:grid-cols-2 max-md:gap-3 max-md:py-6")}>
                <th scope="row" className={cn(line, "py-5 pl-1 pr-4 text-left font-semibold leading-snug text-ink", words ? "align-top max-md:col-span-2 max-md:border-0 max-md:p-0" : "align-middle")}>
                  {row.criterion}
                </th>
                <td className={cn(line, ours, cell, "text-ink max-md:border-white/60", words && "max-md:border-0", last && "rounded-b-xl")}>
                  {words && <SideLabel>Brigadely</SideLabel>}
                  {row.brigadelyMark && <ComparisonMark mark={row.brigadelyMark} className={cn("[&_svg]:h-5 [&_svg]:w-5", words && "mb-1.5 flex")} />}
                  {row.brigadely}
                </td>
                <td className={cn(line, cell, "text-gray-600", words && "max-md:border-0 max-md:bg-gray-100")}>
                  {words && <SideLabel>{other}</SideLabel>}
                  {row.otherMark && <ComparisonMark mark={row.otherMark} showLabel={!words && row.otherMark === "partly"} className={cn("[&_svg]:h-5 [&_svg]:w-5", words && "mb-1.5 flex")} />}
                  {row.other}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Whose cell this is, on phones. */
const SideLabel = ({ children }: { children: string }) => (
  <span aria-hidden="true" className="mb-2 block text-[13px] font-semibold leading-5 text-ink md:hidden">
    {children}
  </span>
);
