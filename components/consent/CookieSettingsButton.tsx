"use client";

import { CONSENT_OPEN_EVENT } from "@/lib/consent";

/** Reopens the cookie banner, so visitors can change or withdraw their choice. */
export default function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))} className={className}>
      Cookie settings
    </button>
  );
}
