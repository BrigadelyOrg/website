"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";

import CalendlyButton from "@/components/CalendlyButton";
import WhatsAppButton from "@/components/cta/WhatsAppButton";
import { EVENTS } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";
import { firstTouch } from "@/lib/attribution";
import { CONSENT_TEXT } from "@/lib/leads/consent-text";
import { HEADCOUNT_BANDS, HONEYPOT_FIELD } from "@/lib/leads/validate";

const INPUT =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 font-sans text-[15px] text-[#0A0A0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";
const LABEL = "mb-1.5 block font-sans text-sm font-semibold text-[#0A0A0A]";

type Status = { state: "idle" | "sending" } | { state: "error"; message: string } | { state: "done"; firstName: string };

/**
 * The demo request form: the only way to book a demo, so every request comes
 * with an email address. Posts to /api/demo-request, which saves the lead in
 * Plunk (subscribed, with how they found us) and notifies the sales inbox.
 * Accepting the terms is required and never pre-ticked; the wording under the
 * button says the request also joins the mailing list.
 */
export default function DemoRequestForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus({ state: "sending" });
    try {
      const response = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          company: form.get("company"),
          headcount: form.get("headcount"),
          acceptedTerms: form.get("terms") === "on",
          [HONEYPOT_FIELD]: form.get(HONEYPOT_FIELD),
          attribution: { ...firstTouch(), page: window.location.pathname },
        }),
      });
      const result = (await response.json().catch(() => null)) as { ok: boolean; error?: string } | null;
      if (!response.ok || !result?.ok) throw new Error(result?.error ?? "Something went wrong, please try again.");
      track(EVENTS.formSubmitted, { form: "demo-request" });
      setStatus({ state: "done", firstName: String(form.get("name") ?? "").trim().split(" ")[0] });
    } catch (error) {
      setStatus({ state: "error", message: error instanceof Error ? error.message : "Something went wrong, please try again." });
    }
  }

  if (status.state === "done") {
    return (
      <div role="status" className="rounded-2xl border border-gray-200 bg-white p-8">
        <p className="font-sans text-2xl font-bold tracking-[-0.01em] text-[#0A0A0A]">Thanks, {status.firstName || "we've got it"}.</p>
        <p className="mt-3 font-sans text-[15px] leading-relaxed text-gray-600">
          We&apos;ll be in touch to arrange your demo. If you&apos;d rather pick a time now, book a call below.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <CalendlyButton className="cursor-pointer rounded-lg bg-primary px-5 py-3 font-sans text-[15px] font-semibold text-white hover:bg-primary-dark" />
          <WhatsAppButton placement="demo-confirmation" />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative rounded-2xl border border-gray-200 bg-white p-7 md:p-8">
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-hp`}>Leave this empty</label>
        <input id={`${id}-hp`} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={LABEL}>Your name</label>
          <input id={`${id}-name`} name="name" required maxLength={100} autoComplete="name" className={INPUT} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={LABEL}>Work email</label>
          <input id={`${id}-email`} name="email" type="email" required autoComplete="email" className={INPUT} />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={LABEL}>Phone or WhatsApp number</label>
          <input id={`${id}-phone`} name="phone" type="tel" required autoComplete="tel" placeholder="+234…" className={INPUT} />
        </div>
        <div>
          <label htmlFor={`${id}-company`} className={LABEL}>Company</label>
          <input id={`${id}-company`} name="company" required maxLength={120} autoComplete="organization" className={INPUT} />
        </div>
        <fieldset className="sm:col-span-2">
          <legend className={LABEL}>Team size</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {HEADCOUNT_BANDS.map((band) => (
              <label key={band.value} className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-300 px-3 py-3 font-sans text-sm text-[#0A0A0A] has-[:checked]:border-primary has-[:checked]:bg-brand-mint/50">
                <input type="radio" name="headcount" value={band.value} required className="accent-[#0a8754]" />
                {band.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <label className="mt-5 flex items-start gap-3 font-sans text-sm text-gray-700">
        <input type="checkbox" name="terms" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#0a8754]" />
        <span>
          I accept the{" "}
          <Link href="/terms" target="_blank" className="font-medium text-primary-dark underline underline-offset-2">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" target="_blank" className="font-medium text-primary-dark underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {status.state === "error" && (
        <p role="alert" className="mt-4 font-sans text-sm font-medium text-[#B42318]">{status.message}</p>
      )}
      <button
        type="submit"
        disabled={status.state === "sending"}
        className="mt-6 w-full rounded-lg bg-primary px-5 py-3 font-sans text-[15px] font-semibold text-white transition hover:bg-primary-dark disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto"
      >
        {status.state === "sending" ? "Sending…" : "Request a demo"}
      </button>
      <p className="mt-4 font-sans text-xs leading-relaxed text-gray-600">
        {CONSENT_TEXT["demo-request"]}
      </p>
    </form>
  );
}
