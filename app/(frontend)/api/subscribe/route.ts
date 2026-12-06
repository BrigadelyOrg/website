import config from "@payload-config";
import { getPayload } from "payload";

import { FEATURE_NAV, type FeatureSlug } from "@/content/navigation";
import { subscribeData, PLUNK_EVENTS } from "@/lib/leads/payload";
import { describePlunkError, plunkConfig, trackEvent } from "@/lib/leads/plunk";
import { allowRequest, clientKey } from "@/lib/leads/rate-limit";
import { json, TRY_AGAIN } from "@/lib/leads/respond";
import { isBot, validateSubscribe } from "@/lib/leads/validate";
import { SITE_URL } from "@/lib/site";

/**
 * POST /api/subscribe: the email capture forms (newsletter, lead magnet,
 * calculator follow-up). The address and details go to Plunk only, as a
 * contact with custom data and an event that starts Plunk's automations.
 * Nothing is stored here, and nothing identifying is logged.
 */
export async function POST(request: Request) {
  if (!allowRequest(`subscribe:${clientKey(request.headers)}`)) {
    return json(429, { ok: false, error: "Too many attempts. Please wait a few minutes and try again." });
  }
  const body: unknown = await request.json().catch(() => null);
  // Bots that fill in the hidden field get a normal-looking answer and nothing is sent.
  if (isBot(body)) return json(200, { ok: true });

  const parsed = validateSubscribe(body);
  if (!parsed.ok) return json(400, { ok: false, error: parsed.error });
  const input = parsed.value;

  if (!plunkConfig().publicKey) {
    console.error("subscribe: PLUNK_PUBLIC_KEY is not set");
    return json(503, { ok: false, error: TRY_AGAIN });
  }

  // A lead magnet's title and file come from the CMS, never from the browser.
  let download: { title: string; url: string; product: string | null } | null = null;
  if (input.variant === "lead-magnet") {
    try {
      const payload = await getPayload({ config });
      const doc = await payload.findByID({ collection: "downloads", id: input.downloadId!, depth: 0 });
      if (!doc.url) throw new Error("no file");
      const product = doc.product && doc.product in FEATURE_NAV ? FEATURE_NAV[doc.product as FeatureSlug].href : null;
      download = { title: doc.title, url: new URL(doc.url, SITE_URL).toString(), product };
    } catch {
      return json(400, { ok: false, error: "This download isn't available." });
    }
  }

  try {
    const { contactId } = await trackEvent({
      event: PLUNK_EVENTS[input.variant],
      email: input.email,
      subscribed: true,
      data: subscribeData(input, download, new Date()),
    });
    console.info(`subscribe: ${input.variant} saved (contact ${contactId ?? "unknown"})`);
    return json(200, { ok: true, ...(download ? { downloadUrl: download.url, product: download.product } : {}) });
  } catch (error) {
    console.error(`subscribe: ${input.variant} failed, Plunk ${describePlunkError(error)}`);
    return json(502, { ok: false, error: TRY_AGAIN });
  }
}
