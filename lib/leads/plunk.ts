/**
 * Plunk, the only store for leads and email addresses (docs/seo/execution-brief.md,
 * Phase D). Server only: the keys come from environment variables.
 *
 * API (docs.useplunk.com, read 2026-12-06), base https://next-api.useplunk.com:
 * - POST /v1/track (public key, pk_): records an event for an email address,
 *   creating the contact if needed and saving `data` on it.
 * - POST /v1/send (secret key, sk_): transactional email from a verified domain.
 * - GET /contacts?search= (secret key): used only to check whether a contact exists.
 *
 * Nothing here logs an email address, name or phone number: errors carry only
 * Plunk's error code and request id.
 */
const API_URL = (process.env.PLUNK_API_URL || "https://next-api.useplunk.com").replace(/\/+$/, "");

export type PlunkData = Record<string, string | number | boolean | null>;

export class PlunkError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    readonly requestId: string | null,
  ) {
    super(`Plunk ${status} ${code}`);
  }
}

export const plunkConfig = () => ({
  publicKey: process.env.PLUNK_PUBLIC_KEY ?? "",
  secretKey: process.env.PLUNK_SECRET_KEY ?? "",
  from: process.env.PLUNK_FROM_EMAIL ?? "",
  salesInbox: process.env.SALES_NOTIFY_EMAIL ?? "",
});

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function call<T>(method: "GET" | "POST", path: string, key: string, body?: unknown): Promise<T> {
  // One retry for rate limits and server errors, as Plunk recommends; other errors fail at once.
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${key}`,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(8000),
    });
    const json: unknown = await response.json().catch(() => null);
    if (response.ok) return json as T;
    if (attempt === 0 && (response.status === 429 || response.status >= 500)) {
      await wait(1000);
      continue;
    }
    const error = (json as { error?: { code?: string; requestId?: string } } | null)?.error;
    throw new PlunkError(response.status, error?.code ?? "UNKNOWN", error?.requestId ?? response.headers.get("x-request-id"));
  }
}

/**
 * Records an event (e.g. "newsletter-signup") for a contact and saves `data`
 * on it; Plunk creates the contact if it is new. Plunk automations triggered by
 * the event send the download and nurture emails. `subscribed`: true for
 * marketing consent, false to create a new contact unsubscribed, undefined to
 * leave an existing contact's choice alone.
 */
export async function trackEvent(input: { event: string; email: string; subscribed?: boolean; data: PlunkData }) {
  const { publicKey } = plunkConfig();
  const body = { event: input.event, email: input.email, data: input.data, ...(input.subscribed === undefined ? {} : { subscribed: input.subscribed }) };
  const result = await call<{ data?: { contact?: string } }>("POST", "/v1/track", publicKey, body);
  return { contactId: result?.data?.contact ?? null };
}

/** Sends one transactional email (the sales notification). */
export async function sendEmail(input: { to: string; subject: string; html: string; replyTo?: string }) {
  const { secretKey, from } = plunkConfig();
  await call("POST", "/v1/send", secretKey, {
    to: input.to,
    from,
    subject: input.subject,
    body: input.html,
    subscribed: false,
    ...(input.replyTo ? { reply: input.replyTo } : {}),
  });
}

/** Whether Plunk already has this contact; null if that can't be checked. */
export async function contactExists(email: string): Promise<boolean | null> {
  const { secretKey } = plunkConfig();
  if (!secretKey) return null;
  try {
    const result = await call<unknown>("GET", `/contacts?search=${encodeURIComponent(email)}&limit=10`, secretKey);
    return JSON.stringify(result).toLowerCase().includes(`"email":"${email.toLowerCase()}"`);
  } catch {
    return null;
  }
}

/** For logs: Plunk's code and request id, never the request's contents. */
export function describePlunkError(error: unknown): string {
  return error instanceof PlunkError
    ? `${error.status} ${error.code}${error.requestId ? ` request=${error.requestId}` : ""}`
    : error instanceof Error
      ? error.name
      : "unknown error";
}
