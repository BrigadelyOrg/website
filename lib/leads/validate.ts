/**
 * Validation for the lead forms (demo request, email capture). Pure functions,
 * shared by the forms and the route handlers, so both agree.
 */
export const HEADCOUNT_BANDS = [
  { value: "1-20", label: "1–20 staff" },
  { value: "21-60", label: "21–60 staff" },
  { value: "61-200", label: "61–200 staff" },
  { value: "200+", label: "More than 200 staff" },
] as const;
export type HeadcountBand = (typeof HEADCOUNT_BANDS)[number]["value"];

export const CAPTURE_VARIANTS = ["newsletter", "lead-magnet", "calculator-followup"] as const;
export type CaptureVariant = (typeof CAPTURE_VARIANTS)[number];

/** How the visitor arrived (lib/attribution.ts), as sent by the browser. */
export type AttributionInput = {
  page: string;
  landing?: string;
  referrer?: string | null;
  at?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
};

export type SubscribeInput = {
  variant: CaptureVariant;
  email: string;
  firstName?: string;
  company?: string;
  headcount?: HeadcountBand;
  /** Downloads collection id; the server looks up its title and file. */
  downloadId?: number;
  /** Calculator name only (never figures). */
  tool?: string;
  attribution: AttributionInput;
};

export type DemoRequestInput = {
  name: string;
  email: string;
  phone: string;
  company: string;
  headcount: HeadcountBand;
  /** Ticked "I accept the Terms of Service and Privacy Policy" (required, never pre-ticked). */
  acceptedTerms: true;
  attribution: AttributionInput;
};

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9][0-9 ()-]{6,19}$/;

type Body = Record<string, unknown>;
const isBody = (value: unknown): value is Body => typeof value === "object" && value !== null && !Array.isArray(value);

function text(body: Body, key: string, max: number): string | undefined {
  const value = body[key];
  if (typeof value !== "string") return undefined;
  const trimmed = value.replace(/\s+/g, " ").trim();
  return trimmed ? trimmed.slice(0, max) : undefined;
}

/** The honeypot field: hidden from people, so only bots fill it in. */
export const HONEYPOT_FIELD = "website";
export function isBot(body: unknown): boolean {
  return isBody(body) && typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD] !== "";
}

function email(body: Body): string | null {
  const value = text(body, "email", 254)?.toLowerCase();
  return value && EMAIL.test(value) ? value : null;
}

function headcount(body: Body): HeadcountBand | undefined {
  const value = body.headcount;
  return HEADCOUNT_BANDS.some((band) => band.value === value) ? (value as HeadcountBand) : undefined;
}

function attribution(body: Body): AttributionInput {
  const source = isBody(body.attribution) ? body.attribution : {};
  const path = (key: string) => {
    const value = text(source, key, 200);
    return value?.startsWith("/") ? value : undefined;
  };
  const result: AttributionInput = { page: path("page") ?? "/" };
  const landing = path("landing");
  if (landing) result.landing = landing;
  const referrer = text(source, "referrer", 200);
  if (referrer && /^https?:\/\//.test(referrer)) result.referrer = referrer;
  const at = text(source, "at", 40);
  if (at && !Number.isNaN(Date.parse(at))) result.at = new Date(at).toISOString();
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const) {
    const value = text(source, key, 100);
    if (value) result[key] = value;
  }
  return result;
}

export function validateSubscribe(body: unknown): Result<SubscribeInput> {
  if (!isBody(body)) return { ok: false, error: "Something is missing. Please check the form." };
  const variant = CAPTURE_VARIANTS.find((v) => v === body.variant);
  if (!variant) return { ok: false, error: "Something is missing. Please check the form." };
  const address = email(body);
  if (!address) return { ok: false, error: "Please enter a valid email address." };

  const value: SubscribeInput = { variant, email: address, attribution: attribution(body) };
  const firstName = text(body, "firstName", 80);
  const company = text(body, "company", 120);
  const band = headcount(body);
  if (firstName) value.firstName = firstName;
  if (company) value.company = company;
  if (band) value.headcount = band;

  if (variant === "lead-magnet") {
    const id = Number(body.downloadId);
    if (!Number.isInteger(id) || id < 1) return { ok: false, error: "This download isn't available." };
    value.downloadId = id;
  }
  if (variant === "calculator-followup") {
    const tool = text(body, "tool", 60);
    if (tool && /^[a-z0-9-]+$/.test(tool)) value.tool = tool;
  }
  return { ok: true, value };
}

export function validateDemoRequest(body: unknown): Result<DemoRequestInput> {
  if (!isBody(body)) return { ok: false, error: "Something is missing. Please check the form." };
  const name = text(body, "name", 100);
  if (!name) return { ok: false, error: "Please enter your name." };
  const address = email(body);
  if (!address) return { ok: false, error: "Please enter a valid email address." };
  const phone = text(body, "phone", 24);
  if (!phone || !PHONE.test(phone)) return { ok: false, error: "Please enter a valid phone or WhatsApp number." };
  const company = text(body, "company", 120);
  if (!company) return { ok: false, error: "Please enter your company's name." };
  const band = headcount(body);
  if (!band) return { ok: false, error: "Please choose your team size." };
  if (body.acceptedTerms !== true) return { ok: false, error: "Please accept the Terms of Service and Privacy Policy." };
  return {
    ok: true,
    value: { name, email: address, phone, company, headcount: band, acceptedTerms: true, attribution: attribution(body) },
  };
}
