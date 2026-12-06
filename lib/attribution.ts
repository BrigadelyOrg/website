/**
 * First-touch attribution: how a visitor first reached the site (landing page,
 * referrer, UTM tags), attached to every lead so organic revenue can be
 * measured. Stored in a first-party cookie for 90 days, but only after the
 * visitor accepts cookies; until then it is kept in memory for this tab.
 */
import { CONSENT_COOKIE, readCookie, writeCookie } from "./consent";

export const TOUCH_COOKIE = "brigadely_first_touch";
const TOUCH_DAYS = 90;
export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export type Touch = {
  landing: string;
  referrer: string | null;
  at: string;
} & Partial<Record<(typeof UTM_KEYS)[number], string>>;

const clip = (value: string, max = 200) => value.trim().slice(0, max);

/**
 * A touch from a page URL and the referrer. Pure, so it can be tested. The
 * referrer is kept only when it is another site (internal navigation is not a
 * source); the landing page is the path only, never the query string.
 */
export function touchFrom(url: URL, referrer: string, now: Date = new Date()): Touch {
  const touch: Touch = { landing: url.pathname, referrer: null, at: now.toISOString() };
  try {
    const ref = referrer ? new URL(referrer) : null;
    if (ref && ref.host !== url.host) touch.referrer = clip(`${ref.protocol}//${ref.host}${ref.pathname}`);
  } catch {
    // An unparseable referrer is simply dropped.
  }
  for (const key of UTM_KEYS) {
    const value = url.searchParams.get(key);
    if (value) touch[key] = clip(value, 100);
  }
  return touch;
}

function parseTouch(value: string | null): Touch | null {
  if (!value) return null;
  try {
    const parsed: unknown = JSON.parse(value);
    return typeof parsed === "object" && parsed !== null && "landing" in parsed ? (parsed as Touch) : null;
  } catch {
    return null;
  }
}

/** This tab's first touch, until it can be stored. */
let pending: Touch | null = null;

/** Records the first touch of this visit (call once on load). */
export function captureFirstTouch(): void {
  if (readCookie(TOUCH_COOKIE) || pending) return;
  pending = touchFrom(new URL(window.location.href), document.referrer);
  persistFirstTouch();
}

/** Stores the first touch in its cookie once the visitor has accepted cookies. */
export function persistFirstTouch(): void {
  if (readCookie(CONSENT_COOKIE) !== "granted" || !pending || readCookie(TOUCH_COOKIE)) return;
  writeCookie(TOUCH_COOKIE, JSON.stringify(pending), TOUCH_DAYS);
}

/** The first touch: from the cookie, else this tab's, else the current page. */
export function firstTouch(): Touch {
  return parseTouch(readCookie(TOUCH_COOKIE)) ?? pending ?? touchFrom(new URL(window.location.href), document.referrer);
}

/**
 * UTM tags to pass on to the app's sign-up page.
 * TODO(selim): confirm with the product team which parameter names the app
 * reads; standard utm_* names are passed for now (an app that doesn't read them
 * ignores them).
 */
export function signupParams(touch: Touch): URLSearchParams {
  const params = new URLSearchParams();
  for (const key of UTM_KEYS) if (touch[key]) params.set(key, touch[key]!);
  return params;
}
