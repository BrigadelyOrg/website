"use client";

import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";

import { EVENTS } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";
import { firstTouch } from "@/lib/attribution";
import { CONSENT_TEXT } from "@/lib/leads/consent-text";
import { HEADCOUNT_BANDS, HONEYPOT_FIELD, type CaptureVariant } from "@/lib/leads/validate";
import { cn } from "@/lib/utils";

type EmailCaptureProps = {
  variant: CaptureVariant;
  /** For analytics: where the form is (e.g. "article-end", "footer"). */
  placement: string;
  /** lead-magnet: the PDF on offer (Content → Downloads). */
  download?: { id: number; title: string; description?: string | null };
  /** calculator-followup: the tool's name (never its figures). */
  tool?: string;
  /** "dark" for the footer. */
  tone?: "light" | "dark";
  className?: string;
};

const COPY: Record<CaptureVariant, { heading: string; body?: string; button: string }> = {
  newsletter: {
    heading: "Monthly guide to payroll, payments and compliance for Nigerian businesses.",
    button: "Subscribe",
  },
  "lead-magnet": { heading: "", button: "Send me the download" },
  "calculator-followup": {
    heading: "Get the 2027 employer compliance calendar and an alert when tax rules change.",
    body: "We send your email address (and team size, if you add it) only. Your figures stay on your device.",
    button: "Send me the calendar",
  },
};

type Status =
  | { state: "idle" | "sending" }
  | { state: "error"; message: string }
  | { state: "done"; downloadUrl?: string; product?: string | null };

/**
 * The site's email capture (Phase D of the SEO brief): newsletter, lead-magnet
 * download and calculator follow-up. Posts to /api/subscribe, which saves the
 * contact in Plunk only. Never pre-ticks anything; the consent wording below
 * the field is stored with the contact.
 */
export default function EmailCapture({ variant, placement, download, tool, tone = "light", className }: EmailCaptureProps) {
  const id = useId();
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const dark = tone === "dark";
  const copy = COPY[variant];
  const heading = variant === "lead-magnet" ? download?.title ?? "Free download" : copy.heading;
  const body = variant === "lead-magnet" ? download?.description : copy.body;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus({ state: "sending" });
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          variant,
          email: form.get("email"),
          firstName: form.get("firstName") ?? undefined,
          company: form.get("company") ?? undefined,
          headcount: form.get("headcount") || undefined,
          downloadId: download?.id,
          tool,
          [HONEYPOT_FIELD]: form.get(HONEYPOT_FIELD),
          attribution: { ...firstTouch(), page: window.location.pathname },
        }),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok: boolean; error?: string; downloadUrl?: string; product?: string | null }
        | null;
      if (!response.ok || !result?.ok) throw new Error(result?.error ?? "Something went wrong, please try again.");

      // Analytics get the form and page only: never the address.
      if (variant === "newsletter") track(EVENTS.newsletterSignup, { placement, variant });
      if (variant === "lead-magnet") track(EVENTS.leadMagnetDownload, { placement, variant, lead_magnet: download?.title });
      track(EVENTS.formSubmitted, { form: variant, placement });
      setStatus({ state: "done", downloadUrl: result.downloadUrl, product: result.product });
    } catch (error) {
      setStatus({ state: "error", message: error instanceof Error ? error.message : "Something went wrong, please try again." });
    }
  }

  const input = cn(
    "w-full rounded-full border px-5 py-3 font-sans text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
    dark ? "border-white/15 bg-white/10 text-white placeholder:text-gray-400" : "border-gray-300 bg-white text-[#111111] placeholder:text-gray-500",
  );
  const label = cn("mb-1.5 block font-sans text-xs font-semibold", dark ? "text-gray-300" : "text-gray-700");
  const muted = dark ? "text-gray-400" : "text-gray-600";

  return (
    <div className={cn(variant !== "newsletter" && !dark && "not-prose rounded-3xl border border-gray-200 bg-white p-7 md:p-8", className)}>
      {variant === "lead-magnet" && (
        <p className="mb-2 inline-flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-primary-dark">
          <Download aria-hidden="true" className="h-3.5 w-3.5" /> Free download
        </p>
      )}
      <p className={cn("font-sans font-bold leading-snug", dark ? "text-sm text-white" : "text-lg text-[#111111]")}>{heading}</p>
      {body && <p className={cn("mt-2 font-sans text-sm leading-relaxed", muted)}>{body}</p>}

      {status.state === "done" ? (
        <div role="status" className="mt-4 font-sans text-sm">
          {variant === "lead-magnet" && status.downloadUrl ? (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href={status.downloadUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark">
                <Download aria-hidden="true" className="h-4 w-4" /> Download now
              </a>
              {status.product && (
                <Link href={status.product} className="inline-flex items-center gap-1 font-semibold text-primary-dark hover:underline">
                  See how Brigadely handles this <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              )}
            </div>
          ) : (
            <p className={dark ? "text-white" : "text-[#111111]"}>
              Thanks, you&apos;re on the list.{" "}
              <Link href="/#how-it-works" className={cn("font-semibold underline underline-offset-4", dark ? "text-white" : "text-primary-dark")}>
                See how Brigadely works
              </Link>
            </p>
          )}
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-4">
          {/* Hidden from people (and from screen readers); bots that fill it in are ignored. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={`${id}-hp`}>Leave this empty</label>
            <input id={`${id}-hp`} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
          </div>

          {variant === "lead-magnet" && (
            <div className="mb-3 grid gap-3 sm:grid-cols-3">
              <div>
                <label htmlFor={`${id}-first`} className={label}>
                  First name <span className="font-normal">(optional)</span>
                </label>
                <input id={`${id}-first`} name="firstName" type="text" autoComplete="given-name" className={input} />
              </div>
              <div>
                <label htmlFor={`${id}-company`} className={label}>
                  Company <span className="font-normal">(optional)</span>
                </label>
                <input id={`${id}-company`} name="company" type="text" autoComplete="organization" className={input} />
              </div>
              <div>
                <label htmlFor={`${id}-team`} className={label}>
                  Team size <span className="font-normal">(optional)</span>
                </label>
                <select id={`${id}-team`} name="headcount" defaultValue="" className={input}>
                  <option value="">Choose</option>
                  {HEADCOUNT_BANDS.map((band) => (
                    <option key={band.value} value={band.value}>
                      {band.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
          {variant === "calculator-followup" && (
            <div className="mb-3">
              <label htmlFor={`${id}-team`} className={label}>
                Team size <span className="font-normal">(optional)</span>
              </label>
              <select id={`${id}-team`} name="headcount" defaultValue="" className={input}>
                <option value="">Choose</option>
                {HEADCOUNT_BANDS.map((band) => (
                  <option key={band.value} value={band.value}>
                    {band.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="flex-1">
              <label htmlFor={`${id}-email`} className={variant === "newsletter" ? "sr-only" : label}>
                Email address
              </label>
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={variant === "newsletter" ? "Your email address" : undefined}
                className={input}
              />
            </div>
            <button
              type="submit"
              disabled={status.state === "sending"}
              className={cn(
                "shrink-0 self-end rounded-full bg-primary px-6 py-3 font-sans text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                dark && "focus-visible:ring-offset-[#111111]",
              )}
            >
              {status.state === "sending" ? "Sending…" : copy.button}
            </button>
          </div>
          {status.state === "error" && (
            <p role="alert" className={cn("mt-3 font-sans text-sm font-medium", dark ? "text-[#FF8B84]" : "text-[#B42318]")}>
              {status.message}
            </p>
          )}
          <p className={cn("mt-3 font-sans text-xs leading-relaxed", muted)}>
            {CONSENT_TEXT[variant]}{" "}
            <Link href="/privacy" className="underline underline-offset-2">
              Privacy policy
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}
