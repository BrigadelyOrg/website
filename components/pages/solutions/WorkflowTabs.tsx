"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export type WorkflowTab = {
  key: string;
  title: string;
  body: string;
  link?: { href: string; label: string } | null;
  /** The drawing shown beside the text (rendered on the server). */
  preview: ReactNode;
};

const FOCUS_RING_DARK =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3A8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1311]";

/**
 * The solution pages' "how Brigadely helps" switcher (WAI-ARIA tabs with
 * automatic activation): numbered tabs, and a panel with the drawing of that
 * product's screen, what it does and a link to its product page. Arrow keys,
 * Home and End move between tabs. Every panel is in the server-rendered HTML;
 * the inactive ones use `hidden`.
 */
export default function WorkflowTabs({ tabs }: { tabs: readonly WorkflowTab[] }) {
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

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
      <div
        role="tablist"
        aria-label="How Brigadely helps"
        className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {tabs.map((tab, index) => {
          const selected = index === active;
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
                "group relative flex shrink-0 items-baseline gap-4 rounded-full border px-4 py-2.5 text-left font-sans transition-colors",
                "lg:rounded-none lg:border-0 lg:border-t lg:border-white/10 lg:px-0 lg:py-5 lg:last:border-b",
                selected
                  ? "border-white bg-white text-[#111111] lg:bg-transparent lg:text-white"
                  : "border-white/15 text-white/70 hover:text-white",
                FOCUS_RING_DARK,
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "hidden text-xs font-bold tabular-nums lg:inline",
                  selected ? "text-[#7DD3A8]" : "text-white/45",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="whitespace-nowrap text-sm font-semibold lg:whitespace-normal lg:text-lg lg:font-bold lg:leading-snug">
                {tab.title}
              </span>
              {/* The selected tab's progress line (desktop) */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -top-px left-0 hidden h-0.5 bg-[#7DD3A8] transition-[width] duration-500 motion-reduce:transition-none lg:block",
                  selected ? "w-full" : "w-0",
                )}
              />
            </button>
          );
        })}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.key}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          tabIndex={0}
          hidden={index !== active}
          className={cn("rounded-[28px] outline-none", FOCUS_RING_DARK)}
        >
          <div className="grid gap-8 rounded-[28px] border border-white/10 bg-white/[0.05] p-4 backdrop-blur-xl sm:p-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:items-center xl:gap-10 xl:p-8">
            <div className="relative motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500">
              <div aria-hidden="true" className="absolute -inset-6 rounded-full bg-primary/30 blur-3xl" />
              <div role="img" aria-label={`Illustration: ${tab.title}`} className="relative">
                <div aria-hidden="true">{tab.preview}</div>
              </div>
            </div>
            <div className="px-2 pb-2 sm:px-0 sm:pb-0">
              <h3 className="font-sans text-2xl font-black leading-tight tracking-[-0.02em] text-white">{tab.title}</h3>
              <p className="mt-4 font-sans text-[15px] leading-relaxed text-white/75">{tab.body}</p>
              {tab.link && (
                <Link
                  href={tab.link.href}
                  className={cn(
                    "mt-6 inline-flex items-center gap-1.5 rounded-sm font-sans text-sm font-semibold text-[#7DD3A8] hover:underline",
                    FOCUS_RING_DARK,
                  )}
                >
                  {tab.link.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
