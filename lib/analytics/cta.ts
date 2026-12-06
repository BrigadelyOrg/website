/**
 * Conversion tracking for the public site: a GA4 `cta_click` event, with
 * `cta_label` and `page_path` parameters, whenever a visitor clicks a sign-up
 * or booking CTA. The click listener is app/(frontend)/CtaTracker.tsx.
 *
 * The Google tag reserves `page_path`: it becomes the event's page location, so
 * GA4 files it under its standard "Page path" dimension (what the dashboard's
 * "Top converting pages" reads) rather than as a separate parameter.
 *
 * The server imports CTA_EVENT too (the dashboard counts these events), so
 * nothing here may touch `window` at import time (track() only does when called).
 */
import { SIGNUP_URL } from "../site";
import { EVENTS } from "./events";
import { track } from "./track";

export const CTA_EVENT = EVENTS.ctaClick;

/** Link or button text that marks a primary conversion CTA. */
const CTA_TEXT = /\b(start free|book a call|book a demo)\b/i;
const MAX_LABEL_LENGTH = 100;

const textOf = (element: HTMLElement) =>
  (element.innerText || element.textContent || "").replace(/\s+/g, " ").trim().slice(0, MAX_LABEL_LENGTH);

/**
 * The CTA label for a clicked element, or null when the click wasn't on a CTA:
 * - anything inside an element with `data-track-cta` (its value, or its text);
 * - a link or button whose text contains "Start free" or "Book a call";
 * - any link to the sign-up page (e.g. "Get started").
 */
export function ctaLabelFor(target: Element): string | null {
  const tagged = target.closest<HTMLElement>("[data-track-cta]");
  if (tagged) return tagged.dataset.trackCta?.trim() || textOf(tagged) || "CTA";

  const control = target.closest<HTMLElement>("a, button");
  if (!control) return null;
  const text = textOf(control);
  if (CTA_TEXT.test(text)) return text;

  const link = target.closest<HTMLAnchorElement>("a[href]");
  if (link?.href.startsWith(SIGNUP_URL)) return textOf(link) || "Sign up";
  return null;
}

/** Sends `cta_click` for a sign-up or booking CTA (see lib/analytics/track.ts). */
export function trackCtaClick(label: string): void {
  track(CTA_EVENT, { cta_label: label });
}
