"use client";

import { useEffect } from "react";

import { ctaLabelFor, trackCtaClick } from "@/lib/analytics/cta";
import { EVENTS } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";
import { captureFirstTouch, firstTouch, signupParams } from "@/lib/attribution";
import { SIGNUP_URL } from "@/lib/site";

/** Calendly's pop-up posts this message to the page when a call is booked. */
const CALENDLY_ORIGIN = "https://calendly.com";
const CALENDLY_BOOKED = "calendly.event_scheduled";

/**
 * Site-wide conversion tracking, mounted once in the (frontend) layout (so
 * /admin is never tracked):
 * - records how the visitor first arrived (lib/attribution.ts);
 * - `cta_click` for sign-up and booking CTAs (lib/analytics/cta.ts);
 * - `trial_started` for sign-up links, which also carry the first touch's UTM
 *   tags on to the app's sign-up page;
 * - `demo_booked` when a call is booked in the Calendly pop-up.
 * Events wait in the dataLayer and are sent only if the visitor accepts cookies.
 */
export function CtaTracker() {
  useEffect(() => {
    captureFirstTouch();

    const onClick = (event: MouseEvent) => {
      // Primary clicks (including keyboard Enter), and middle clicks that open a link in a new tab.
      if (event.type === "auxclick" && event.button !== 1) return;
      if (!(event.target instanceof Element)) return;
      const label = ctaLabelFor(event.target);
      if (label) trackCtaClick(label);

      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (link?.href.startsWith(SIGNUP_URL)) {
        track(EVENTS.trialStarted, { cta_label: label ?? "Sign up" });
        // Runs before the browser follows the link, so the new tab gets the tags.
        const url = new URL(link.href);
        for (const [key, value] of signupParams(firstTouch())) if (!url.searchParams.has(key)) url.searchParams.set(key, value);
        link.href = url.toString();
      }
    };
    const onMessage = (event: MessageEvent) => {
      const data = event.data as { event?: unknown } | null;
      if (event.origin === CALENDLY_ORIGIN && data?.event === CALENDLY_BOOKED) track(EVENTS.demoBooked);
    };

    // Capture phase: runs even if a component stops the click from bubbling.
    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("auxclick", onClick, { capture: true });
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("auxclick", onClick, { capture: true });
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return null;
}
