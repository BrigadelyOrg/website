import { cn } from "@/lib/utils";

export type Mark = "yes" | "partly" | "no";

const LABELS: Record<Mark, string> = { yes: "Yes", partly: "Partly", no: "No" };

/**
 * A comparison row's verdict for one side: a tick, a half tick or a cross,
 * drawn inline (no icon library, no coloured circle). The word is always
 * there for screen readers; `showLabel` also prints it.
 */
export default function ComparisonMark({
  mark,
  tone = "light",
  showLabel = false,
  className,
}: {
  mark: Mark;
  tone?: "light" | "dark";
  showLabel?: boolean;
  className?: string;
}) {
  const colour =
    mark === "yes"
      ? tone === "light"
        ? "text-primary"
        : "text-[#7DD3A8]"
      : mark === "partly"
        ? tone === "light"
          ? "text-[#8A6A12]"
          : "text-[#E9C46A]"
        : tone === "light"
          ? "text-gray-500"
          : "text-white/55";

  return (
    <span className={cn("inline-flex items-center gap-1.5", colour, className)}>
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" className="shrink-0" fill="none">
        {mark === "yes" && (
          <path d="M4 10.5l3.6 3.6L16 5.8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {mark === "partly" && (
          <>
            <circle cx="10" cy="10" r="6.6" stroke="currentColor" strokeWidth="2" />
            <path d="M10 3.4a6.6 6.6 0 0 1 0 13.2z" fill="currentColor" />
          </>
        )}
        {mark === "no" && (
          <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        )}
      </svg>
      <span className={showLabel ? "font-sans text-[11px] font-bold uppercase tracking-[0.12em]" : "sr-only"}>
        {LABELS[mark]}
      </span>
    </span>
  );
}
