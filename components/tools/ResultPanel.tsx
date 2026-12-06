import { Backdrop } from "@/components/pages/styles";
import { cn } from "@/lib/utils";

import { formatNaira } from "./ResultRow";

export type Segment = { label: string; value: number; /** Tailwind background class. */ fill: string };

/**
 * A calculator's answer on Brand Black: the headline figure, a bar showing how
 * the pay splits up, and a legend with every amount (so the colours are never
 * the only key). Only the headline is announced when the figures change.
 */
export default function ResultPanel({
  label,
  value,
  note,
  segments,
}: {
  label: string;
  value: number;
  note?: string;
  segments: Segment[];
}) {
  const total = segments.reduce((sum, segment) => sum + Math.max(0, segment.value), 0);
  return (
    <div className="relative flex flex-col overflow-hidden rounded-xl bg-ink p-6 text-white sm:p-8">
      <Backdrop tone="dark" />
      <div className="relative">
        <div aria-live="polite">
          <p className="font-sans text-[15px] text-white/80">{label}</p>
          <p className="mt-1 break-words font-sans text-[2.5rem] font-semibold leading-tight tabular-nums sm:text-[3rem]">{formatNaira(Math.max(0, value))}</p>
        </div>
        {note && <p className="mt-1 font-sans text-sm text-white/75">{note}</p>}

        {total > 0 && (
          <>
            <div aria-hidden="true" className="mt-8 flex h-3 gap-0.5 overflow-hidden rounded-full bg-white/10">
              {segments.map((segment) =>
                segment.value > 0 ? (
                  <span
                    key={segment.label}
                    className={cn("transition-[width] duration-500 motion-reduce:transition-none", segment.fill)}
                    style={{ width: `${(segment.value / total) * 100}%`, minWidth: 4 }}
                  />
                ) : null,
              )}
            </div>
            <dl className="mt-5 divide-y divide-white/10 border-y border-white/10 font-sans text-[15px]">
              {segments.map((segment) => (
                <div key={segment.label} className="flex items-center justify-between gap-4 py-3">
                  <dt className="flex items-center gap-2.5 text-white/85">
                    <span aria-hidden="true" className={cn("h-2.5 w-2.5 shrink-0 rounded-[3px]", segment.fill)} />
                    {segment.label}
                  </dt>
                  <dd className="font-medium tabular-nums">{formatNaira(segment.value)}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </div>
    </div>
  );
}
