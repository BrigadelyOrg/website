import { describe, expect, it } from "vitest";

import { touchFrom } from "../attribution";
import { whatsappGroupUrl } from "../whatsapp";
import { demoRequestData, salesEmail, subscribeData } from "./payload";
import { allowRequest } from "./rate-limit";
import { isBot, validateDemoRequest, validateSubscribe } from "./validate";

const NOW = new Date("2026-12-06T10:00:00.000Z");
const attribution = { page: "/blog/test", landing: "/glossary/paye", referrer: "https://www.google.com/", utm_source: "google" };

describe("validateSubscribe", () => {
  it("accepts a newsletter signup and normalises the address", () => {
    const result = validateSubscribe({ variant: "newsletter", email: "  Ada@Example.COM ", attribution });
    expect(result).toEqual({ ok: true, value: { variant: "newsletter", email: "ada@example.com", attribution: expect.objectContaining({ page: "/blog/test", utm_source: "google" }) } });
  });

  it("rejects bad addresses, unknown variants and lead magnets without a file", () => {
    expect(validateSubscribe({ variant: "newsletter", email: "nope" }).ok).toBe(false);
    expect(validateSubscribe({ variant: "spam", email: "a@b.co" }).ok).toBe(false);
    expect(validateSubscribe({ variant: "lead-magnet", email: "a@b.co" }).ok).toBe(false);
  });

  it("keeps only a tool name for the calculator follow-up, never figures", () => {
    const result = validateSubscribe({ variant: "calculator-followup", email: "a@b.co", tool: "paye-calculator", salary: 500000, attribution });
    expect(result.ok && result.value).toEqual(expect.objectContaining({ tool: "paye-calculator" }));
    expect(JSON.stringify(result)).not.toContain("500000");
  });

  it("drops attribution values that aren't paths or URLs", () => {
    const result = validateSubscribe({ variant: "newsletter", email: "a@b.co", attribution: { page: "javascript:alert(1)", referrer: "ftp://x" } });
    expect(result.ok && result.value.attribution).toEqual({ page: "/" });
  });
});

describe("validateDemoRequest", () => {
  const valid = { name: "Ada Obi", email: "ada@example.com", phone: "+234 801 234 5678", company: "Acme", headcount: "21-60", acceptedTerms: true, attribution };

  it("accepts a complete request with the terms accepted", () => {
    const result = validateDemoRequest(valid);
    expect(result.ok && result.value.acceptedTerms).toBe(true);
  });

  it("refuses a request without the terms accepted", () => {
    expect(validateDemoRequest({ ...valid, acceptedTerms: false })).toEqual({ ok: false, error: "Please accept the Terms of Service and Privacy Policy." });
    expect(validateDemoRequest({ ...valid, acceptedTerms: "on" }).ok).toBe(false);
  });

  it("requires every field", () => {
    for (const key of ["name", "email", "phone", "company", "headcount"]) {
      expect(validateDemoRequest({ ...valid, [key]: "" }).ok, key).toBe(false);
    }
    expect(validateDemoRequest({ ...valid, headcount: "5000" }).ok).toBe(false);
  });
});

describe("honeypot", () => {
  it("flags bots that fill in the hidden field", () => {
    expect(isBot({ website: "http://spam" })).toBe(true);
    expect(isBot({ website: "" })).toBe(false);
  });
});

describe("Plunk contact data", () => {
  it("stores the variant, source and consent wording for a signup", () => {
    const input = { variant: "newsletter" as const, email: "a@b.co", attribution };
    expect(subscribeData(input, null, NOW)).toEqual({
      lead_type: "newsletter",
      source_page: "/blog/test",
      source_landing: "/glossary/paye",
      source_referrer: "https://www.google.com/",
      utm_source: "google",
      consent_text: "We'll email you our monthly guide. Unsubscribe any time.",
      consent_at: "2026-12-06T10:00:00.000Z",
    });
  });

  it("stores the demo request details and the wording accepted", () => {
    const input = { name: "Ada Obi", email: "a@b.co", phone: "+2348012345678", company: "Acme", headcount: "21-60" as const, acceptedTerms: true as const, attribution };
    const data = demoRequestData(input, NOW);
    expect(data).toEqual(expect.objectContaining({ lead_type: "demo-request", first_name: "Ada", company: "Acme", headcount_band: "21-60" }));
    expect(data.consent_text).toBe(
      "I accept the Terms of Service and Privacy Policy. We'll use your details to arrange your demo and add you to our mailing list for occasional guides. Unsubscribe any time.",
    );
  });

  it("escapes HTML in the sales email", () => {
    const { html, subject } = salesEmail({ name: "<b>x</b>", email: "a@b.co", phone: "+2348012345678", company: "A\nB", headcount: "1-20", acceptedTerms: true, attribution });
    expect(html).toContain("&lt;b&gt;x&lt;/b&gt;");
    expect(subject).not.toMatch(/[\r\n]/);
  });
});

describe("rate limit", () => {
  it("allows five requests per window from one address", () => {
    const key = `test:${Math.random()}`;
    const results = Array.from({ length: 6 }, () => allowRequest(key, 5, 60_000, 1_000));
    expect(results).toEqual([true, true, true, true, true, false]);
    expect(allowRequest(key, 5, 60_000, 70_000)).toBe(true);
  });
});

describe("attribution", () => {
  it("keeps the landing path, external referrer and UTM tags", () => {
    const touch = touchFrom(new URL("https://brigadely.com/glossary/paye?utm_source=google&utm_campaign=x&q=secret"), "https://www.google.com/search?q=paye", NOW);
    expect(touch).toEqual({ landing: "/glossary/paye", referrer: "https://www.google.com/search", at: NOW.toISOString(), utm_source: "google", utm_campaign: "x" });
  });

  it("ignores internal referrers", () => {
    expect(touchFrom(new URL("https://brigadely.com/pricing"), "https://brigadely.com/").referrer).toBeNull();
  });
});

describe("WhatsApp group link", () => {
  it("accepts an https WhatsApp invite link and rejects anything else", () => {
    expect(whatsappGroupUrl(" https://chat.whatsapp.com/AbCdEf123 ")).toBe("https://chat.whatsapp.com/AbCdEf123");
    expect(whatsappGroupUrl("http://chat.whatsapp.com/AbCdEf123")).toBe("");
    expect(whatsappGroupUrl("https://evil.example/chat.whatsapp.com")).toBe("");
    expect(whatsappGroupUrl("")).toBe("");
    expect(whatsappGroupUrl(undefined)).toBe("");
  });
});
