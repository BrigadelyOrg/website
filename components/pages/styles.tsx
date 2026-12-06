import Image from "next/image";

import { TRUSTED_COMPANIES, TRUSTED_HEADING } from "@/content/customers";
import { cn } from "@/lib/utils";

/**
 * The site's look, from Brand Identity 2026: white and G-100 surfaces, Brand
 * Black bands, Brand Green for actions, the Kimbarley, Josh and Bud accents as
 * soft washes and category markers, and frosted cards with hairline borders.
 * Type tokens (EYEBROW, H2, H3, BODY) are in components/features/shared.tsx.
 */

/** A frosted card floating over a wash or a photo. */
export const GLASS =
  "rounded-xl border border-white/50 bg-white/75 shadow-[0_1px_2px_rgba(10,10,10,0.05),0_24px_48px_-20px_rgba(10,10,10,0.25)] backdrop-blur-md";

/** A frosted card on Brand Black. */
export const GLASS_DARK = "rounded-xl border border-white/10 bg-white/[0.05] backdrop-blur-md";

/** A small frosted status pill, e.g. "PAYE remitted • ₦612,400"; put a <StateDot /> first. */
export const GLASS_PILL =
  "inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/60 bg-white/85 px-3 py-1.5 font-sans text-[13px] font-medium tabular-nums text-ink shadow-[0_8px_24px_-12px_rgba(10,10,10,0.35)] backdrop-blur-md";

/** The Brand Black band that breaks up a page. */
export const INK_BAND = "bg-ink";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";
const BUTTON = "inline-flex items-center justify-center gap-1.5 rounded-lg px-5 py-3 font-sans text-[15px] font-semibold transition-colors";

/** Main action. */
export const BUTTON_PRIMARY = `${BUTTON} bg-primary text-white hover:bg-primary-dark ${FOCUS}`;
/** Second action on light surfaces. */
export const BUTTON_SECONDARY = `${BUTTON} border border-gray-300 bg-white text-ink hover:border-ink ${FOCUS}`;
/** Second action on Brand Black. */
export const BUTTON_ON_DARK = `${BUTTON} border border-white/25 text-white hover:border-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink`;
/** Both actions on Brand Green. */
export const BUTTON_ON_GREEN = `${BUTTON} bg-white text-ink hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary`;
export const BUTTON_ON_GREEN_SECONDARY = `${BUTTON} border border-white/60 text-white hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary`;

/** H1: the guide's 48pt bold, once per page. */
export const H1 =
  "text-balance font-sans text-[2.5rem] font-bold leading-[1.12] text-ink sm:text-[3.25rem] lg:text-[3.75rem] lg:leading-[1.1]";

const STATE_DOTS = { success: "bg-success", warning: "bg-warning", info: "bg-info", neutral: "bg-gray-400" } as const;

/** A status colour from the guide, always beside words. */
export function StateDot({ state = "success", className }: { state?: keyof typeof STATE_DOTS; className?: string }) {
  return <span aria-hidden="true" className={cn("h-1.5 w-1.5 shrink-0 rounded-full", STATE_DOTS[state], className)} />;
}

/**
 * Soft brand colour behind a section's content: P-50 green with faint Josh and
 * Kimbarley on light surfaces, deep green and Kimbarley on black. Gradients
 * only (no blur filters), so it costs nothing to scroll. Place it inside a
 * `relative overflow-hidden` parent and give the content `relative`.
 */
export function Backdrop({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const light =
    "radial-gradient(44rem 30rem at 85% 0%, #E3F2EC 0%, rgba(227,242,236,0) 72%), radial-gradient(28rem 20rem at 100% 55%, rgba(237,184,110,0.20) 0%, rgba(237,184,110,0) 70%), radial-gradient(30rem 22rem at 45% 110%, rgba(169,153,198,0.16) 0%, rgba(169,153,198,0) 70%)";
  const dark =
    "radial-gradient(40rem 28rem at 8% 0%, rgba(10,135,84,0.38) 0%, rgba(10,135,84,0) 70%), radial-gradient(32rem 24rem at 95% 25%, rgba(111,92,146,0.34) 0%, rgba(111,92,146,0) 70%), radial-gradient(30rem 20rem at 60% 115%, rgba(237,184,110,0.14) 0%, rgba(237,184,110,0) 70%)";
  return <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)} style={{ backgroundImage: tone === "light" ? light : dark }} />;
}

/** The confirmed customer logos, in one quiet row. */
export function TrustedLogos({ className }: { className?: string }) {
  return (
    <div className={cn("px-6 py-12", className)}>
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-7 lg:flex-row lg:gap-12">
        <p className="shrink-0 text-center font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-gray-600 lg:max-w-[11rem] lg:text-left">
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
