"use client";

import { useId } from "react";

/** A naira amount field: digits only, shown with thousands separators. Values stay in component state. */
export default function MoneyInput({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block font-sans text-sm font-semibold text-[#111111]">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-0.5 font-sans text-xs text-gray-600">
          {hint}
        </p>
      )}
      <div className="mt-2 flex items-center rounded-xl border border-gray-300 bg-white focus-within:ring-2 focus-within:ring-primary">
        <span aria-hidden="true" className="pl-4 font-sans text-gray-600">
          ₦
        </span>
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          aria-describedby={hint ? `${id}-hint` : undefined}
          value={value ? value.toLocaleString("en-NG") : ""}
          onChange={(event) => onChange(Number(event.target.value.replace(/[^0-9]/g, "").slice(0, 12)) || 0)}
          className="w-full rounded-xl bg-transparent px-2 py-3 font-sans text-base font-semibold text-[#111111] focus-visible:outline-none"
        />
      </div>
    </div>
  );
}
