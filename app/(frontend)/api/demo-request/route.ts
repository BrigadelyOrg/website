import { demoRequestData, PLUNK_EVENTS, salesEmail } from "@/lib/leads/payload";
import { contactExists, describePlunkError, plunkConfig, sendEmail, trackEvent } from "@/lib/leads/plunk";
import { allowRequest, clientKey } from "@/lib/leads/rate-limit";
import { json, TRY_AGAIN } from "@/lib/leads/respond";
import { isBot, validateDemoRequest } from "@/lib/leads/validate";

/**
 * POST /api/demo-request: the /book-a-demo form. The person is saved in Plunk
 * (event "demo-request" with their details and source), then the sales inbox
 * (SALES_NOTIFY_EMAIL) gets a notification through Plunk. Optionally, the
 * lead is also forwarded to LEAD_WEBHOOK_URL (e.g. a CRM).
 * Nothing is stored here, and nothing identifying is logged.
 */
export async function POST(request: Request) {
  if (!allowRequest(`demo:${clientKey(request.headers)}`)) {
    return json(429, { ok: false, error: "Too many attempts. Please wait a few minutes and try again." });
  }
  const body: unknown = await request.json().catch(() => null);
  if (isBot(body)) return json(200, { ok: true });

  const parsed = validateDemoRequest(body);
  if (!parsed.ok) return json(400, { ok: false, error: parsed.error });
  const input = parsed.value;

  const { publicKey, secretKey, from, salesInbox } = plunkConfig();
  if (!publicKey) {
    console.error("demo-request: PLUNK_PUBLIC_KEY is not set");
    return json(503, { ok: false, error: TRY_AGAIN });
  }

  // Asking for a demo is not consent to marketing email. A new contact is
  // created unsubscribed; an existing contact keeps their choice, unless the
  // box was ticked. If Plunk can't tell us, assume new (the privacy-safe side).
  let subscribed: boolean | undefined = true;
  if (!input.marketingOptIn) subscribed = (await contactExists(input.email)) === true ? undefined : false;

  let contactId: string | null;
  try {
    ({ contactId } = await trackEvent({
      event: PLUNK_EVENTS["demo-request"],
      email: input.email,
      subscribed,
      data: demoRequestData(input, new Date()),
    }));
  } catch (error) {
    console.error(`demo-request: failed, Plunk ${describePlunkError(error)}`);
    return json(502, { ok: false, error: TRY_AGAIN });
  }

  // The lead is saved; a failed notification is logged (without details) but doesn't fail the request.
  if (secretKey && from && salesInbox) {
    try {
      await sendEmail({ to: salesInbox, ...salesEmail(input), replyTo: input.email });
    } catch (error) {
      console.error(`demo-request: sales notification failed (contact ${contactId ?? "unknown"}), Plunk ${describePlunkError(error)}`);
    }
  } else {
    console.error("demo-request: sales notification skipped (PLUNK_SECRET_KEY, PLUNK_FROM_EMAIL or SALES_NOTIFY_EMAIL not set)");
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "demo-request", ...input, submittedAt: new Date().toISOString() }),
        signal: AbortSignal.timeout(5000),
      });
    } catch {
      console.error(`demo-request: webhook failed (contact ${contactId ?? "unknown"})`);
    }
  }

  console.info(`demo-request: saved (contact ${contactId ?? "unknown"})`);
  return json(200, { ok: true });
}
