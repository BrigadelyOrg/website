import type { EventName, EventProps } from "./events";

type DataLayerWindow = Window & { dataLayer?: unknown[] };

/**
 * The standard gtag() function. The Google tag that GTM loads reads these
 * commands from the dataLayer; each must be the `arguments` object itself,
 * not an array (an array is read as a GTM command).
 *
 * Commands queue in the dataLayer until GTM loads, which happens only after
 * the visitor accepts analytics cookies (components/ConsentBanner.tsx). If they
 * never accept, nothing is sent.
 */
export const gtag: (...command: unknown[]) => void = function () {
  const page = window as DataLayerWindow;
  // eslint-disable-next-line prefer-rest-params
  (page.dataLayer ??= []).push(arguments);
};

/**
 * Sends a GA4 event with the current page. `page_path` is reserved by the
 * Google tag: GA4 files it under its standard "Page path" dimension.
 */
export function track(event: EventName, props: EventProps = {}): void {
  if (typeof window === "undefined") return;
  gtag("event", event, { ...props, page_path: window.location.pathname });
}
