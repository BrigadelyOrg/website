"use client";

import { useEffect } from "react";

import { gtag } from "@/lib/analytics/track";
import { persistFirstTouch } from "@/lib/attribution";
import { CONSENT_EVENT, readConsent, type Consent } from "@/lib/consent";

const GTM_ID = "GTM-NQPV8M79";
/**
 * Optional direct GA4 tag. GTM already sends page views to G-4ZN7WY06BD, so
 * leave NEXT_PUBLIC_GA_MEASUREMENT_ID empty in production or every view counts twice.
 */
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

function addScript(src: string) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

let loaded = false;

/** Loads GTM (and the optional GA4 tag): only ever called once the visitor has accepted. */
function loadAnalytics() {
  if (loaded) return;
  loaded = true;
  gtag("consent", "update", { analytics_storage: "granted" });
  const page = window as Window & { dataLayer?: unknown[] };
  (page.dataLayer ??= []).push({ "gtm.start": Date.now(), event: "gtm.js" });
  addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  if (GA_MEASUREMENT_ID) {
    gtag("js", new Date());
    gtag("config", GA_MEASUREMENT_ID);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`);
  }
}

/**
 * Analytics only with consent (Nigeria Data Protection Act; privacy policy §10).
 * Google Consent Mode starts with everything denied; GTM, and so GA4, loads
 * only after the visitor accepts in the cookie banner. Events sent before that
 * (lib/analytics/track.ts) wait in the dataLayer and go out once GTM loads; if
 * the visitor never accepts, nothing is sent.
 *
 * If a visitor withdraws consent, the page reloads without GTM and Google
 * Analytics cookies are removed.
 */
export default function AnalyticsLoader() {
  useEffect(() => {
    gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
    if (readConsent() === "granted") loadAnalytics();

    const onChange = (event: Event) => {
      const consent = (event as CustomEvent<Consent>).detail;
      if (consent === "granted") {
        loadAnalytics();
        persistFirstTouch();
      } else if (loaded) {
        for (const name of document.cookie.split("; ").map((c) => c.split("=")[0])) {
          if (name.startsWith("_ga")) {
            document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${window.location.hostname.replace(/^www\./, "")}`;
            document.cookie = `${name}=; Max-Age=0; Path=/`;
          }
        }
        window.location.reload();
      }
    };
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  return null;
}
