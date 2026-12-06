/**
 * The visitor's analytics-cookie choice, kept in a first-party cookie (a
 * strictly necessary cookie: it only records the choice). Until they accept,
 * GTM/GA4 isn't loaded and no attribution cookie is set.
 *
 * Browser only: call these from event handlers or effects.
 */
export const CONSENT_COOKIE = "brigadely_consent";
/** How long a choice is remembered before the banner asks again. */
const CONSENT_DAYS = 180;
/** Fired on `window` when the choice changes, so the loader and banner can react. */
export const CONSENT_EVENT = "brigadely:consent";
/** Fired to reopen the banner (footer "Cookie settings"). */
export const CONSENT_OPEN_EVENT = "brigadely:consent-open";

export type Consent = "granted" | "denied";

export function readCookie(name: string): string | null {
  const match = document.cookie.split("; ").find((part) => part.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
}

export function writeCookie(name: string, value: string, days: number): void {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${days * 86400}; Path=/; SameSite=Lax${secure}`;
}

export function deleteCookie(name: string): void {
  document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
}

/** The stored choice, or null if the visitor hasn't chosen yet. */
export function readConsent(): Consent | null {
  const value = readCookie(CONSENT_COOKIE);
  return value === "granted" || value === "denied" ? value : null;
}

export function saveConsent(consent: Consent): void {
  writeCookie(CONSENT_COOKIE, consent, CONSENT_DAYS);
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: consent }));
}
