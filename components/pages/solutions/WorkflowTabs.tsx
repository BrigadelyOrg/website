"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { StateDot } from "@/components/pages/styles";
import { ACCENT_STYLES, type Accent } from "@/content/categories";
import type { LedgerRow } from "@/content/exampleLedger";
import { cn } from "@/lib/utils";

export type WorkflowTab = {
  key: string;
  title: string;
  body: string;
  link?: { href: string; label: string } | null;
  /** The picture shown beside the text (rendered on the server). */
  preview: ReactNode;
  accent?: Accent;
  /** The ledger row this tab writes to. */
  ledgerKey?: string | null;
};

const FOCUS_RING_DARK =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

/** The soft colour behind a drawing, in its category's accent. */
const GLOWS: Record<Accent, string> = {
  josh: "radial-gradient(60% 60% at 50% 45%, rgba(237,184,110,0.38), transparent 75%)",
  kim: "radial-gradient(60% 60% at 50% 45%, rgba(169,153,198,0.42), transparent 75%)",
  bud: "radial-gradient(60% 60% at 50% 45%, rgba(219,200,177,0.36), transparent 75%)",
};

const ROW_HEIGHT = 52;

/**
 * A numbered workflow on Brand Black (WAI-ARIA tabs, automatic activation;
 * arrow keys, Home and End move between tabs). Each tab shows
 * that product's screen and what it does, and, with `ledger`, highlights the
 * entry it writes in a running ledger underneath. Every panel is in the
 * server-rendered HTML; the inactive ones use `hidden`.
 */
export default function WorkflowTabs({ tabs, ledger = [] }: { tabs: readonly WorkflowTab[]; ledger?: readonly LedgerRow[] }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    const next = (index + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, () => void> = {
      ArrowDown: () => select(active + 1),
      ArrowRight: () => select(active + 1),
      ArrowUp: () => select(active - 1),
      ArrowLeft: () => select(active - 1),
      Home: () => select(0),
      End: () => select(tabs.length - 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    move();
  };

  const activeRow = ledger.findIndex((row) => row.key === tabs[active]?.ledgerKey);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)] lg:gap-10">
      <div
        role="tablist"
        aria-label="How it works"
        className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {tabs.map((tab, index) => {
          const selected = index === active;
          const accent = tab.accent ? ACCENT_STYLES[tab.accent] : null;
          return (
            <button
              key={tab.key}
              ref={(element) => {
                buttons.current[index] = element;
              }}
              id={`${id}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${id}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={onKeyDown}
              className={cn(
                "group relative flex shrink-0 items-center gap-3 rounded-lg border px-4 py-2.5 text-left font-sans transition-colors lg:border-transparent lg:px-4 lg:py-3.5",
                selected
                  ? "border-white bg-white text-ink lg:border-white/10 lg:bg-white/[0.07] lg:text-white"
                  : "border-white/15 text-white/70 hover:text-white lg:hover:bg-white/[0.03]",
                FOCUS_RING_DARK,
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-2.5 w-2.5 shrink-0 rounded-[3px] transition-opacity",
                  accent ? accent.line : "bg-brand-500",
                  selected ? "opacity-100" : "opacity-50 group-hover:opacity-80",
                )}
              />
              <span className="whitespace-nowrap text-sm font-medium lg:whitespace-normal lg:text-base">{tab.title}</span>
              <span aria-hidden="true" className="ml-auto hidden text-xs font-medium tabular-nums text-white/55 lg:inline">
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <div className="min-w-0">
        {tabs.map((tab, index) => (
          <div
            key={tab.key}
            id={`${id}-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${index}`}
            tabIndex={0}
            hidden={index !== active}
            className={cn("rounded-2xl outline-none", FOCUS_RING_DARK)}
          >
            <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md md:grid-cols-[minmax(0,11fr)_minmax(0,9fr)]">
              <div className="relative flex min-h-[20rem] items-center justify-center p-5 sm:p-8">
                <div aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: GLOWS[tab.accent ?? "kim"] }} />
                <div className="relative w-full max-w-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500">{tab.preview}</div>
              </div>
              <div className="flex flex-col justify-center border-t border-white/10 p-6 sm:p-8 md:border-l md:border-t-0">
                <h3 className="font-sans text-xl font-semibold leading-snug text-white md:text-2xl">{tab.title}</h3>
                <p className="mt-3 font-sans text-[15px] leading-[1.55] text-white/75">{tab.body}</p>
                {tab.link && (
                  <Link
                    href={tab.link.href}
                    className={cn("mt-6 inline-flex items-center gap-1.5 self-start rounded-sm font-sans text-[15px] font-semibold text-white hover:underline", FOCUS_RING_DARK)}
                  >
                    {tab.link.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* The running ledger: every tab writes one entry, and the open one is highlighted. Decoration beside the panels. */}
        {ledger.length > 0 && (
          <div aria-hidden="true" className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] max-sm:hidden">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-2.5 font-sans text-xs text-white/60">
              <span className="font-medium text-white/80">Ledger, this month</span>
              <span>Example figures</span>
            </div>
            <div className="relative">
              <div
                className={cn(
                  "absolute inset-x-0 top-0 border-l-2 bg-white/[0.07] transition-[transform,border-color] duration-500 ease-out motion-reduce:transition-none",
                  activeRow >= 0 ? ACCENT_STYLES[ledger[activeRow].accent].border : "opacity-0",
                )}
                style={{ height: ROW_HEIGHT, transform: `translateY(${Math.max(activeRow, 0) * ROW_HEIGHT}px)` }}
              />
              <ul className="relative divide-y divide-white/[0.06]">
                {ledger.map((row, index) => {
                  const on = index === activeRow;
                  return (
                    <li
                      key={row.key}
                      style={{ height: ROW_HEIGHT }}
                      className={cn(
                        "grid grid-cols-[minmax(0,1fr)_auto_7.5rem] items-center gap-6 px-5 font-sans text-[13px] transition-colors duration-300",
                        on ? "text-white" : "text-white/55",
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className={cn("h-2 w-2 shrink-0 rounded-[2px]", ACCENT_STYLES[row.accent].line, !on && "opacity-50")} />
                        <span className="truncate">
                          <span className="font-medium">{row.label}</span> <span className="opacity-70">{row.detail}</span>
                        </span>
                      </span>
                      <span className="font-medium tabular-nums">{row.amount}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <StateDot state={row.state} className={on ? undefined : "opacity-60"} />
                        {row.status}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
