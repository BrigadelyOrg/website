/** One line of a calculator's working. */
export default function ResultRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-6 py-2.5 ${strong ? "font-semibold text-ink" : "text-gray-600"}`}>
      <dt>{label}</dt>
      <dd className={`tabular-nums ${strong ? "" : "font-medium text-ink"}`}>{value}</dd>
    </div>
  );
}

/** "₦1,234,567.50" (kobo only when there are some). */
export const formatNaira = (value: number) =>
  `₦${value.toLocaleString("en-NG", { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 })}`;
