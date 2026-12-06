"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import DemoLink from "@/components/cta/DemoLink";
import { SIGNUP_URL, TRIAL_CTA } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Phones only, on buyer-intent articles: a bar with the free trial and a demo
 * request that appears once the reader is a quarter of the way down.
 */
export default function StickyTrialBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrollable > 0 && window.scrollY / scrollable > 0.25);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Keeps the end of the page clear of the bar. */}
      <div aria-hidden="true" className="h-20 md:hidden" />
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur transition-transform duration-200 md:hidden motion-reduce:transition-none",
          visible ? "translate-y-0" : "translate-y-full",
        )}
        aria-hidden={!visible}
        inert={!visible}
      >
        <div className="flex gap-2">
          <Link
            href={SIGNUP_URL}
            target="_blank"
            rel="noopener"
            className="flex-1 rounded-lg bg-primary px-4 py-3 text-center font-sans text-[15px] font-semibold text-white"
          >
            {TRIAL_CTA}
          </Link>
          <DemoLink className="rounded-lg border border-[#0A0A0A]/20 bg-white px-4 py-3 font-sans text-[15px] font-semibold text-[#0A0A0A]">
            Book a demo
          </DemoLink>
        </div>
      </div>
    </>
  );
}
