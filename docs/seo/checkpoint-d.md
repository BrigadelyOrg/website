# Checkpoint D: conversion layer

Date: 6 December 2026 · Branch: `main` · **Not committed** (Selim commits and pushes)

Phase D turns visits into leads and records where each lead came from. Leads go to **Plunk only**: nothing is stored in Payload or any other database, and no email address, name or phone number is logged.

The Checkpoint C corrections from Selim's answers are applied first (see `checkpoint-c.md`, section 7).

## What was built

| Brief item | Built |
| --- | --- |
| D1 CTA component | `components/cta/Cta.tsx`, with three stages: **Learn** (a related guide), **Consider** (product page and pricing), **Decide** (free trial, book a demo, WhatsApp). Editors can add one to any article or glossary term with the new **Call to action** block. |
| D2 WhatsApp | `components/cta/WhatsAppButton.tsx`. "Join our WhatsApp group" opens Brigadely's WhatsApp group (`NEXT_PUBLIC_WHATSAPP_GROUP_URL`; changed from a number at Selim's request after Checkpoint D) and sends `whatsapp_click`. Group invite links can't carry a pre-filled message, so the brief's page-naming message no longer applies. It appears in the glossary closing card, the article closing card, the footer, /book-a-demo, the mobile trial bar and the Decide CTA, and shows nowhere until the link is set. |
| D3 Demo request | `/book-a-demo` asks for name, work email, phone or WhatsApp, company and team size (1–20, 21–60, 61–200, more than 200). It posts to `/api/demo-request`, which validates the input, rate-limits and checks a honeypot, then saves the person in Plunk (event `demo-request`) and emails `SALES_NOTIFY_EMAIL` through Plunk. Optionally it also posts the lead to `LEAD_WEBHOOK_URL`. The page also offers "Book a call" (Calendly) and WhatsApp. |
| D4 Attribution | On the first visit, the landing page, referrer and UTM tags are recorded (`lib/attribution.ts`). They are kept in a 90-day first-party cookie **only after the visitor accepts cookies**, and in memory for the tab until then. They are attached to every lead and added to sign-up links as `utm_*` (TODO(selim): confirm the parameter names the app reads). |
| D5 Analytics and consent | `track()` (`lib/analytics/track.ts`) sends `cta_click`, `whatsapp_click`, `demo_booked` (Calendly's "booked" message), `trial_started` (sign-up link clicks), `lead_magnet_download`, `newsletter_signup` and `form_submitted`, with `tool_used` ready for Phase F. Events carry no email addresses or figures. A **cookie banner** (Accept / Reject, equally easy, nothing pre-selected) controls GTM: it loads only after "Accept", with Google Consent Mode defaulting to denied. "Cookie settings" in the footer reopens the banner, and withdrawing consent removes GA cookies and reloads without GTM. The always-on GTM script and the no-JavaScript GTM iframe were removed. |
| D6 Blog template | After each article's introduction there is a CTA matched to the topic: Consider with the matching product page, otherwise Learn with the glossary (`content/blogCtas.ts`). The closing card adds WhatsApp. A newsletter form sits at the end of every article. On articles ticked **Buyer-intent article** in the CMS, phones get a sticky "Start free - 30 days" + WhatsApp bar, and larger screens get a one-time email prompt (once per session, at 60% scroll or when the pointer leaves the page, closable, never on phones). |
| D7 Email capture | `components/leads/EmailCapture.tsx` has three variants: **newsletter** (email only), **lead magnet** (email required; first name, company and team size optional; the download link shows straight away, plus "See how Brigadely handles this") and **calculator follow-up** (email and optional team size, for Phase F). All post to `/api/subscribe`. A newsletter form is in the **footer of every page**, so it reaches the glossary terms most search visitors land on, and at the end of every article. Writers offer a PDF with the new **Lead magnet** block, choosing a file from the new **Downloads** library. |

Each form shows its consent wording under the field. The wording and a timestamp are stored on the Plunk contact. Nothing is pre-ticked. A demo request is not marketing consent: a new contact is created **unsubscribed** unless the optional "Send me occasional guides" box is ticked, and an existing contact keeps their choice.

**Safety switch:** the forms appear only when `PLUNK_PUBLIC_KEY` is set. Without it (checked on a production-like build), no form shows anywhere and /book-a-demo offers "Book a call" and email instead. Pushing before Plunk is set up therefore shows no broken forms.

## What Plunk receives

Plunk API v1 (`https://next-api.useplunk.com`, docs read 6 December):

| Lead | Calls | Event | Subscribed |
| --- | --- | --- | --- |
| Newsletter | `POST /v1/track` (public key) | `newsletter-signup` | yes |
| Lead magnet | `POST /v1/track` | `lead-magnet-download` | yes |
| Calculator follow-up | `POST /v1/track` | `calculator-followup` | yes |
| Demo request | `GET /contacts?search=` (secret key: is this person already a contact?), `POST /v1/track`, then `POST /v1/send` (secret key) to the sales inbox | `demo-request` | only if the box is ticked |

Data saved on the contact:
- **Every lead:** `lead_type`, `source_page`, `source_landing`, `source_referrer`, `source_first_seen`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `consent_text`, `consent_at`.
- **Lead magnet:** also `first_name`, `company`, `headcount_band`, `lead_magnet`, `download_url`.
- **Calculator follow-up:** also `tool` and `headcount_band`. The calculator's figures are never sent; a test proves extra fields such as a salary are dropped.
- **Demo request:** also `name`, `first_name`, `company`, `phone`, `headcount_band`.

The lead magnet's title and file come from the CMS by ID, never from the browser, so nobody can make Plunk email a link of their choosing.

## Rehearsal on a local build (Checkpoint D flow)

This ran against a local stand-in that answers like Plunk's API and records every request, because no Plunk keys are configured yet. The WhatsApp link was a fake.

1. **Landed** on `/glossary/paye?utm_source=test-newsletter&utm_medium=email&utm_campaign=dec-launch`. The banner showed, and GTM made 0 requests.
2. **Accepted cookies.** GTM loaded, and the first-touch cookie recorded `/glossary/paye` with the three UTM tags.
3. **Glossary closing card:** showed a WhatsApp button (then a number with a pre-filled message, since replaced by the group link).
4. **Article, Payroll category:** after the introduction came "See how Brigadely handles payroll" with "See Payroll" and "View pricing".
5. **Lead magnet:** after sending, "Download now" and "See how Brigadely handles this" (→ /statutory-compliance) appeared. Plunk received `lead-magnet-download` with the landing page and UTM tags of step 1.
6. **One-time prompt:** appeared at 70% scroll on desktop, and closed.
7. **Footer newsletter:** Plunk received `newsletter-signup`.
8. **Sign-up click:** the app's sign-up page was asked for `/signup?utm_source=test-newsletter&utm_medium=email&utm_campaign=dec-launch`.
9. **/book-a-demo:** Plunk received:
   - the contact check;
   - `demo-request` with name, company, phone, team size, source and UTM tags, `subscribed: false`;
   - a sales email to the inbox with subject "Demo request: Acme Test Ltd (21-60 staff)", reply-to set to the lead, and a table of the details and source.
10. **GA4 commands on the article:** consent default (denied), consent update (granted), `lead_magnet_download`, `form_submitted`, `cta_click`, `trial_started`. None contained an email address.
11. **Phone visitor who rejected:** GTM made 0 requests, the only cookie was the choice itself, and the sticky trial bar showed with no horizontal overflow.
12. **Server checks:**
    - A filled honeypot returned 200 and sent nothing to Plunk.
    - The 6th request from one address within 10 minutes got 429.
    - With Plunk down, the visitor saw "Something went wrong, please try again or reach us in our WhatsApp group" (wording updated for the group link).
    - Server log lines are of the form "subscribe: newsletter saved (contact ct_…)".
    - **0 email addresses in the server log.**

Checks: `next build` passes; type-check passes; lint has 0 errors; `npm test` passes 41 tests (validation, the exact Plunk data, honeypot, rate limit, attribution, WhatsApp links, the intro-CTA rules and the statutory facts).

## Database migration

`20261206_031712_lead_capture`, additive:
- a `downloads` table (uploads, PDF only, stored in S3 like media)
- `posts.buyer_intent` (default false)

Up, down and up were tested on the local database. It runs on production at the first deploy after you push, after `20261206_023112_seo_foundation` and `20261206_024820_case_studies`.

## To go live: Selim

1. **Plunk:**
   - Verify the sending domain (three DKIM CNAMEs, merge Plunk's `include:` into the existing SPF record, and one bounce MX).
   - Create the keys.
   - Build automations on the events: `newsletter-signup` (welcome), `lead-magnet-download` (email `{{download_url}}`), `calculator-followup`, and `demo-request` (optional).
2. **Netlify environment variables** (all documented in `.env.example`):
   - `PLUNK_PUBLIC_KEY`, `PLUNK_SECRET_KEY` (secret), `PLUNK_FROM_EMAIL`, `SALES_NOTIFY_EMAIL`
   - `NEXT_PUBLIC_WHATSAPP_GROUP_URL` (the group's invite link)
   - optional `LEAD_WEBHOOK_URL` (secret)
3. **GA4:** mark `demo_booked`, `trial_started`, `form_submitted`, `newsletter_signup`, `lead_magnet_download` and `whatsapp_click` as key events. Analytics now counts only visitors who accept cookies, so expect lower numbers than before.
4. **Upload lead magnets** in Content → Downloads, and add them to articles with the Lead magnet block. Tick **Buyer-intent article** on comparison, pricing and "how to choose" posts.
5. **Privacy policy:** it should name Plunk as the processor for email leads, and mention the first-touch cookie and the consent banner. I haven't edited the legal text.

## TODO(selim)

- The sign-up parameter names the app accepts (`utm_*` are passed for now).
- The WhatsApp group link, Plunk keys, sending domain and sales inbox.
- Lead-magnet files. `/resources` still redirects to `/blog`; a lead-magnet library page there makes sense once there are a few downloads.
- Whether Plunk should send a confirmation email before newsletter emails (double opt-in). It stops people signing up someone else's address.
