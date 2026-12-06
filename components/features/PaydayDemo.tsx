"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { CategoryMark, Status } from "@/components/pages/markers";
import { cn } from "@/lib/utils";

export type PaydayPerson = {
  role: string;
  /** Net pay, already formatted. */
  net: string;
  photo: { src: string; focus: string };
};

type Phase = "ready" | "paying" | "paid";

/** How long each person takes to go from "Ready" to "Paid". */
const STEP_MS = 380;

/**
 * A payroll the visitor can approve: one press pays the four people on screen
 * in turn, then the payslips go out. It is a drawing with example figures, so
 * nothing is sent anywhere. With reduced motion everyone is paid at once.
 */
export default function PaydayDemo({ people, others, total, staff, className }: { people: PaydayPerson[]; others: number; total: string; staff: number; className?: string }) {
  const [phase, setPhase] = useState<Phase>("ready");
  const [paid, setPaid] = useState(0);

  useEffect(() => {
    if (phase !== "paying") return;
    const timer = setTimeout(() => {
      if (paid < people.length) setPaid(paid + 1);
      else setPhase("paid");
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [phase, paid, people.length]);

  const approve = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaid(people.length);
      setPhase("paid");
    } else {
      setPhase("paying");
    }
  };
  const reset = () => {
    setPaid(0);
    setPhase("ready");
  };

  return (
    <div role="group" aria-label="Try it: an example payroll" className={cn("rounded-lg border border-gray-200 bg-white font-sans text-ink", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-gray-200 px-5 py-3">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <CategoryMark accent="josh" />
          This month&apos;s payroll
        </p>
        <p className="text-[13px] tabular-nums text-gray-600">{staff} staff</p>
      </div>

      <ul className="divide-y divide-gray-100 px-5">
        {people.map((person, index) => {
          const done = index < paid;
          return (
            <li key={person.role} className="grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-3 py-2.5">
              <span className="relative h-9 w-9 overflow-hidden rounded-full bg-gray-100">
                <Image src={person.photo.src} alt="" fill sizes="72px" className="object-cover" style={{ objectPosition: person.photo.focus }} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{person.role}</span>
                <span className="block text-[13px] tabular-nums text-gray-600">{person.net}</span>
              </span>
              <Status state={done ? "success" : "neutral"}>{done ? "Paid" : "Ready"}</Status>
            </li>
          );
        })}
        <li className="py-2.5 text-[13px] text-gray-600">and {others} more</li>
      </ul>

      <div className="border-t border-gray-200 px-5 pb-4 pt-3">
        <p className="flex items-baseline justify-between gap-3">
          <span className="text-sm text-gray-600">Net pay</span>
          <span className="text-lg font-semibold tabular-nums">{total}</span>
        </p>
        {phase === "paid" ? (
          <div className="mt-3 flex h-11 items-center justify-between gap-3 rounded-lg bg-brand-50 px-4">
            <p role="status" className="text-sm font-semibold">
              Everyone&apos;s paid. {staff} payslips sent.
            </p>
            <button
              type="button"
              onClick={reset}
              className="shrink-0 rounded-sm text-sm font-medium text-primary-dark underline underline-offset-2 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Again
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={approve}
            disabled={phase === "paying"}
            className="mt-3 h-11 w-full rounded-lg bg-ink text-[15px] font-semibold text-white transition-colors hover:bg-gray-800 disabled:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {phase === "paying" ? "Paying…" : "Approve payroll"}
          </button>
        )}
        <p className="mt-2.5 text-center text-xs text-gray-600">Example figures. Go on, approve it.</p>
      </div>
    </div>
  );
}
