"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { CONSENT_OPEN_EVENT, readConsent, saveConsent, type Consent } from "@/lib/consent";

const BUTTON =
  "rounded-lg px-5 py-2.5 font-sans text-[15px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

/**
 * The cookie choice. It doesn't block the page, both choices are equally easy,
 * and nothing is pre-selected. "Cookie settings" in the footer reopens it.
 */
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Reading the cookie must wait until the page is in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (readConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (consent: Consent) => {
    saveConsent(consent);
    setOpen(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie choice"
      className="fixed inset-x-3 bottom-3 z-[60] rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_24px_64px_-24px_rgba(17,17,17,0.35)] sm:inset-x-auto sm:left-4 sm:max-w-md"
    >
      <p className="font-sans text-sm leading-relaxed text-gray-700">
        We&apos;d like to use analytics cookies to see how people use our site and where they come from.
        They stay off unless you accept.{" "}
        <Link href="/privacy" className="font-medium text-primary-dark underline underline-offset-4">
          Privacy policy
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => choose("granted")} className={`${BUTTON} bg-primary text-white hover:bg-primary-dark`}>
          Accept analytics
        </button>
        <button type="button" onClick={() => choose("denied")} className={`${BUTTON} border border-[#0A0A0A]/20 text-[#0A0A0A] hover:border-[#0A0A0A]/50`}>
          Reject
        </button>
      </div>
    </div>
  );
}
