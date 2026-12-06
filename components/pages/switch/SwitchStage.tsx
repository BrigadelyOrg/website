"use client";

import { useEffect, useState, type ReactNode } from "react";

import { GLASS_PILL, StateDot } from "@/components/pages/styles";
import { PILLS } from "@/content/exampleLedger";
import { cn } from "@/lib/utils";

/** A scrap of the old way: placed, tilted, and swept towards the ledger when the switch is on. */
const SCRAP =
  "absolute rounded-lg border border-gray-200 bg-white p-4 font-sans text-[13px] leading-5 text-ink shadow-[0_18px_40px_-20px_rgba(10,10,10,0.45)] transition-[transform,opacity] duration-700 ease-in-out motion-reduce:transition-none";

/**
 * The hub's hero picture, with a real switch. Off: a grey photo and the four
 * places the work used to live. On: the same photo in colour, and one ledger.
 * It switches itself on once, shortly after the page opens; after that it is
 * the visitor's. The face in the photo stays clear at every width.
 */
export default function SwitchStage({ photo, ledger }: { photo: ReactNode; ledger: ReactNode }) {
  const [on, setOn] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched) return;
    const timer = setTimeout(() => setOn(true), 1800);
    return () => clearTimeout(timer);
  }, [touched]);

  const scrap = (off: string, swept: string) => cn(SCRAP, on ? `${swept} opacity-0` : off);

  return (
    <div className="relative">
      <div className="absolute inset-x-0 -top-7 z-20 flex justify-center">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Show the business on Brigadely"
          onClick={() => {
            setTouched(true);
            setOn(!on);
          }}
          className="flex h-14 items-center gap-3.5 rounded-full border border-gray-200 bg-white px-5 font-sans text-[15px] font-semibold shadow-[0_18px_40px_-20px_rgba(10,10,10,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span className={cn("transition-colors", on ? "text-gray-500" : "text-ink")}>Before</span>
          <span aria-hidden="true" className={cn("flex h-8 w-14 items-center rounded-full p-1 transition-colors duration-300", on ? "bg-primary" : "bg-gray-400")}>
            <span className={cn("h-6 w-6 rounded-full bg-white transition-transform duration-300 motion-reduce:transition-none", on && "translate-x-6")} />
          </span>
          <span className={cn("transition-colors", on ? "text-ink" : "text-gray-500")}>On Brigadely</span>
        </button>
      </div>

      <div aria-hidden="true" className={cn("relative h-[35rem] overflow-hidden rounded-2xl transition-colors duration-1000 lg:h-[38rem]", on ? "bg-brand-900" : "bg-gray-300")}>
        {/* From sm to xl the photo is wider than the stage and trimmed on the left, which moves the face away from the ledger. */}
        <div className={cn("absolute right-0 top-0 h-[22rem] w-full transition-[filter] duration-1000 motion-reduce:transition-none sm:h-full sm:w-[130%] xl:w-full", !on && "grayscale")}>{photo}</div>

        {/* Before */}
        <div className={scrap("bottom-[10.5rem] left-4 w-56 -rotate-3 sm:bottom-[7%] sm:left-[3%] lg:bottom-auto lg:left-[4%] lg:top-[13%] lg:w-64", "translate-x-40 translate-y-10")}>
          <p className="font-semibold">December payroll FINAL v3.xlsx</p>
          <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded bg-gray-200 text-[11px] tabular-nums text-gray-600">
            {["Gross", "PAYE", "Net", "420,000", "#REF!", "?", "380,000", "#REF!", "?"].map((value, i) => (
              <span key={i} className={cn("bg-white px-2 py-1", i < 3 && "bg-gray-100 font-semibold text-ink", value === "#REF!" && "bg-danger/15 text-ink")}>
                {value}
              </span>
            ))}
          </div>
        </div>
        <div className={scrap("bottom-6 left-6 w-52 rotate-2 sm:bottom-auto sm:left-auto sm:right-[8%] sm:top-[41%] lg:bottom-[14%] lg:left-[9%] lg:right-auto lg:top-auto", "translate-x-40 -translate-y-16")}>
          <p className="text-gray-600">Bank transfer</p>
          <p className="mt-0.5 font-semibold tabular-nums">7 of 24 typed in</p>
          <div className="mt-3 h-1.5 rounded-full bg-gray-200">
            <div className="h-full w-[29%] rounded-full bg-ink" />
          </div>
        </div>
        <div className={scrap("bottom-[7.5rem] right-3 w-44 rotate-3 sm:bottom-auto sm:right-[5%] sm:top-[16%] sm:w-60", "-translate-x-32 translate-y-16")}>
          <p className="font-semibold">PAYE receipt, November</p>
          <p className="mt-1 flex items-center gap-2 text-gray-600">
            <StateDot state="warning" /> Can&apos;t find it
          </p>
        </div>
        <div className={scrap("max-sm:hidden sm:bottom-[16%] sm:right-[7%] sm:w-64 sm:-rotate-2", "-translate-x-32 -translate-y-16")}>
          <p className="text-gray-600">Accounts group, 6:42 pm</p>
          <p className="mt-1 font-semibold">Please, who approved this invoice?</p>
        </div>

        {/* On Brigadely */}
        <div
          className={cn(
            "absolute bottom-4 left-1/2 w-[min(17rem,calc(100%-2rem))] -translate-x-1/2 transition-[transform,opacity] duration-700 ease-out motion-reduce:transition-none sm:bottom-1/2 sm:left-auto sm:right-[4%] sm:w-[18rem] sm:translate-x-0 lg:w-[22rem]",
            on ? "opacity-100 delay-300 sm:translate-y-1/2" : "translate-y-10 opacity-0 sm:translate-y-[60%]",
          )}
        >
          <div className="rounded-xl bg-white p-1.5 shadow-[0_32px_70px_-28px_rgba(10,10,10,0.6)]">{ledger}</div>
        </div>
        <div className="absolute bottom-[12%] left-[5%] flex flex-col items-start gap-3 max-sm:hidden">
          {[PILLS.payroll, PILLS.paye].map((pill, i) => (
            <p
              key={pill}
              className={cn(GLASS_PILL, "px-4 py-2.5 text-sm transition-[transform,opacity] duration-500 motion-reduce:transition-none", on ? "opacity-100" : "translate-y-4 opacity-0")}
              style={{ transitionDelay: on ? `${600 + i * 200}ms` : "0ms" }}
            >
              <StateDot />
              {pill}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
