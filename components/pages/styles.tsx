import Image from "next/image";

import { TRUSTED_COMPANIES, TRUSTED_HEADING } from "@/content/customers";
import { cn } from "@/lib/utils";

/**
 * Shared look of the CMS-built pages (/solutions and /compare): frosted glass
 * cards over a faint grid, deep ink, and figures in tabular numerals.
 */

/** A frosted card on a light surface. */
export const GLASS =
  "rounded-2xl border border-white/80 bg-white/75 shadow-[0_28px_60px_-30px_rgba(17,17,17,0.35)] ring-1 ring-[#111111]/[0.06] backdrop-blur-xl";

/** A frosted card on the dark band. */
export const GLASS_DARK = "rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl";

/** A small frosted status pill, e.g. "PAYE remitted • ₦612,400". */
export const GLASS_PILL =
  "inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/80 bg-white/80 px-3.5 py-2 font-sans text-xs font-semibold text-[#111111] shadow-[0_16px_32px_-18px_rgba(17,17,17,0.45)] ring-1 ring-[#111111]/[0.06] backdrop-blur-xl";

/** The near-black band that breaks up each page. */
export const INK_BAND = "bg-[#0E1311]";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

/** The two button styles; on dark backgrounds use BUTTON_ON_DARK for the second one. */
export const BUTTON_PRIMARY = `inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-7 py-4 font-sans text-sm font-semibold text-white transition hover:bg-primary-dark ${FOCUS}`;
export const BUTTON_SECONDARY = `inline-flex items-center justify-center gap-1.5 rounded-full border border-[#111111]/20 bg-white/60 px-7 py-4 font-sans text-sm font-semibold text-[#111111] transition hover:border-[#111111]/50 ${FOCUS}`;
export const BUTTON_ON_DARK = `inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 px-7 py-4 font-sans text-sm font-semibold text-white transition hover:border-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3A8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1311]`;

/** H1 on these pages. */
export const H1 =
  "text-balance font-sans text-[2.5rem] font-black leading-[1] tracking-[-0.035em] text-[#111111] sm:text-5xl lg:text-[3.4rem]";

/**
 * A faint square grid behind a section, fading out towards the edges. Place it
 * inside a `relative` parent; it ignores the pointer and screen readers.
 */
export function GridBackdrop({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const line = tone === "light" ? "rgba(17,17,17,0.07)" : "rgba(255,255,255,0.06)";
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
        backgroundSize: "44px 44px",
        maskImage: "radial-gradient(ellipse 80% 70% at 70% 40%, black 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 70% 40%, black 30%, transparent 80%)",
      }}
    />
  );
}

/** The confirmed customer logos, in one quiet row. */
export function TrustedLogos({ className }: { className?: string }) {
  return (
    <div className={cn("px-6 py-12", className)}>
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-7 lg:flex-row lg:gap-12">
        <p className="shrink-0 text-center font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-gray-600 lg:max-w-[11rem] lg:text-left">
          {TRUSTED_HEADING}
        </p>
        <ul className="flex flex-1 flex-wrap items-center justify-center gap-x-10 gap-y-5 lg:justify-between">
          {TRUSTED_COMPANIES.map((company) => (
            <li key={company.name}>
              <Image
                src={company.src}
                alt={company.alt}
                width={company.width}
                height={company.height}
                sizes="160px"
                className="h-7 w-auto object-contain opacity-60 grayscale"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
