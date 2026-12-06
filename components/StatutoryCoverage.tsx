import { coverageRows } from "@/content/capabilities";
import { cn } from "@/lib/utils";

const STATUS = {
  live: { label: "Live", className: "bg-brand-mint text-primary-dark" },
  "coming-2027": { label: "Coming in 2027", className: "bg-[#FEF3C7] text-[#92400E]" },
} as const;

/**
 * What Brigadely does today for each statutory obligation, in plain words,
 * from content/capabilities.ts. Unconfirmed obligations are not shown.
 */
export default function StatutoryCoverage({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-gray-200 p-6 md:p-8", className)}>
      <h3 className="font-sans text-lg font-bold text-[#0A0A0A]">What Brigadely does today</h3>
      <ul className="mt-5 divide-y divide-gray-200">
        {coverageRows().map((row) => (
          <li key={row.names} className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:gap-6">
            <p className="font-sans text-sm font-bold text-[#0A0A0A] sm:w-36 sm:shrink-0">{row.names}</p>
            <p className="flex-1 font-sans text-sm leading-relaxed text-gray-700">{row.note}</p>
            <span
              className={cn(
                "inline-flex self-start whitespace-nowrap rounded-full px-3 py-1 font-sans text-xs font-semibold",
                STATUS[row.status].className,
              )}
            >
              {STATUS[row.status].label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
