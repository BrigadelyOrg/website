/**
 * What is stored on a Plunk contact for each kind of lead. Pure, so it can be
 * tested: only the fields listed here leave the site.
 */
import { CONSENT_TEXT } from "./consent-text";
import type { PlunkData } from "./plunk";
import type { AttributionInput, DemoRequestInput, SubscribeInput } from "./validate";

/** Plunk event names, which start Plunk automations. */
export const PLUNK_EVENTS = {
  newsletter: "newsletter-signup",
  "lead-magnet": "lead-magnet-download",
  "calculator-followup": "calculator-followup",
  "demo-request": "demo-request",
} as const;

/**
 * Where the lead came from. Plunk keeps the latest value of each field, so for
 * a returning contact these describe the visit that produced the latest lead.
 */
function sourceData(a: AttributionInput): PlunkData {
  return {
    source_page: a.page,
    source_landing: a.landing ?? null,
    source_referrer: a.referrer ?? null,
    source_first_seen: a.at ?? null,
    utm_source: a.utm_source ?? null,
    utm_medium: a.utm_medium ?? null,
    utm_campaign: a.utm_campaign ?? null,
    utm_term: a.utm_term ?? null,
    utm_content: a.utm_content ?? null,
  };
}

/** Plunk ignores nulls on new contacts and removes the field on existing ones, so drop them. */
const compact = (data: PlunkData): PlunkData => Object.fromEntries(Object.entries(data).filter(([, v]) => v !== null && v !== ""));

export function subscribeData(input: SubscribeInput, download: { title: string; url: string } | null, now: Date): PlunkData {
  return compact({
    lead_type: input.variant,
    first_name: input.firstName ?? null,
    company: input.company ?? null,
    headcount_band: input.headcount ?? null,
    lead_magnet: download?.title ?? null,
    download_url: download?.url ?? null,
    tool: input.tool ?? null,
    ...sourceData(input.attribution),
    consent_text: CONSENT_TEXT[input.variant],
    consent_at: now.toISOString(),
  });
}

export function demoRequestData(input: DemoRequestInput, now: Date): PlunkData {
  const consent = input.marketingOptIn
    ? `${CONSENT_TEXT["demo-request"]} ${CONSENT_TEXT["demo-request-marketing"]}`
    : CONSENT_TEXT["demo-request"];
  return compact({
    lead_type: "demo-request",
    name: input.name,
    first_name: input.name.split(" ")[0],
    company: input.company,
    phone: input.phone,
    headcount_band: input.headcount,
    ...sourceData(input.attribution),
    consent_text: consent,
    consent_at: now.toISOString(),
  });
}

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** The sales notification for a demo request: the lead's details and where they came from. */
export function salesEmail(input: DemoRequestInput): { subject: string; html: string } {
  const a = input.attribution;
  const rows: [string, string | undefined | null][] = [
    ["Name", input.name],
    ["Email", input.email],
    ["Phone / WhatsApp", input.phone],
    ["Company", input.company],
    ["Team size", input.headcount],
    ["Wants guides by email", input.marketingOptIn ? "Yes" : "No"],
    ["Sent from", a.page],
    ["First landed on", a.landing],
    ["Referrer", a.referrer],
    ["UTM source / medium / campaign", [a.utm_source, a.utm_medium, a.utm_campaign].filter(Boolean).join(" / ") || null],
  ];
  const body = rows
    .filter(([, value]) => value)
    .map(([label, value]) => `<tr><td style="padding:4px 12px 4px 0;color:#555">${escape(label)}</td><td style="padding:4px 0"><strong>${escape(value!)}</strong></td></tr>`)
    .join("");
  return {
    subject: `Demo request: ${input.company} (${input.headcount} staff)`.replace(/[\r\n]+/g, " "),
    html: `<p>A new demo request from brigadely.com. Reply to this email to answer ${escape(input.name)} directly.</p><table>${body}</table>`,
  };
}
