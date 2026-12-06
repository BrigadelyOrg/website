/**
 * GA4 event names sent from the public site (lib/analytics/track.ts). Server
 * code may import this file: nothing here touches `window`.
 *
 * Mark the ones that matter as key events in GA4 (Admin → Events).
 */
export const EVENTS = {
  /** A sign-up or booking CTA was clicked (cta_label, page_path). */
  ctaClick: "cta_click",
  /** A WhatsApp button was clicked (placement). */
  whatsappClick: "whatsapp_click",
  /** A call was booked in the Calendly pop-up. */
  demoBooked: "demo_booked",
  /** A sign-up link was clicked (until the app confirms the sign-up itself). */
  trialStarted: "trial_started",
  /** A calculator produced a result (tool name only: never amounts). */
  toolUsed: "tool_used",
  leadMagnetDownload: "lead_magnet_download",
  newsletterSignup: "newsletter_signup",
  /** A lead form was sent successfully (form). */
  formSubmitted: "form_submitted",
} as const;

export type EventName = (typeof EVENTS)[keyof typeof EVENTS];

/**
 * Parameters an event may carry. Deliberately no free text from forms: never
 * an email address, name, phone number, salary, amount or result.
 */
export type EventProps = {
  cta_label?: string;
  placement?: string;
  form?: "demo-request" | "newsletter" | "lead-magnet" | "calculator-followup";
  variant?: string;
  lead_magnet?: string;
  tool?: string;
};
