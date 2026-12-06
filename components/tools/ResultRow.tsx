/** One line of a calculator's results. */
export default function ResultRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={strong ? "flex justify-between gap-4 border-t border-gray-200 py-3" : "flex justify-between gap-4 py-2.5"}>
      <dt className={strong ? "font-semibold text-[#111111]" : "text-gray-600"}>{label}</dt>
      <dd className={strong ? "font-bold text-[#111111]" : "font-semibold text-[#111111]"}>{value}</dd>
    </div>
  );
}

/** "₦1,234,567.50" (kobo only when there are some). */
export const formatNaira = (value: number) =>
  `₦${value.toLocaleString("en-NG", { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 })}`;
