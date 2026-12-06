import type { ReactNode } from "react";

import { ACCENT_STYLES, type Accent } from "@/content/categories";
import { cn } from "@/lib/utils";

import { StateDot } from "./styles";

/** Interface states from the brand guide, as a dot and a tint behind dark text. */
export type StatusState = "success" | "warning" | "info" | "neutral";

const STATE_TINTS: Record<StatusState, string> = {
  success: "bg-success/15",
  warning: "bg-warning/20",
  info: "bg-info/15",
  neutral: "bg-gray-100",
};

/** A status tag, e.g. "Paid". */
export function Status({ state = "success", children }: { state?: StatusState; children: ReactNode }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-md px-1.5 py-0.5 font-sans text-[11px] font-medium leading-4 text-ink", STATE_TINTS[state])}>
      <StateDot state={state} />
      {children}
    </span>
  );
}

/** A small square in a category's colour, beside its name. */
export function CategoryMark({ accent, className }: { accent: Accent; className?: string }) {
  return <span aria-hidden="true" className={cn("h-2.5 w-2.5 shrink-0 rounded-[3px]", ACCENT_STYLES[accent].fill, className)} />;
}
