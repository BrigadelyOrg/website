"use client";

import { useId, type ReactNode } from "react";

/** A naira amount field: digits only, shown with thousands separators. Values stay in component state. */
export default function MoneyInput({
  label,
  hint,
  value,
  onChange,
  action,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
  /** A small shortcut beside the label, e.g. "Use 8%". */
  action?: ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-sans text-[15px] font-semibold leading-6 text-ink">
          {label}
        </label>
        {action}
      </div>
      <div className="mt-2 flex h-12 items-center rounded-lg border border-gray-300 bg-white transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25 hover:border-gray-500">
        <span aria-hidden="true" className="pl-4 font-sans text-base text-gray-600">
          ₦
        </span>
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          aria-describedby={hint ? `${id}-hint` : undefined}
          value={value ? value.toLocaleString("en-NG") : ""}
          placeholder="0"
          onChange={(event) => onChange(Number(event.target.value.replace(/[^0-9]/g, "").slice(0, 12)) || 0)}
          className="h-full w-full rounded-lg bg-transparent px-2 font-sans text-lg font-medium tabular-nums text-ink placeholder:text-gray-400 focus-visible:outline-none"
        />
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 font-sans text-[13px] leading-5 text-gray-600">
          {hint}
        </p>
      )}
    </div>
  );
}
