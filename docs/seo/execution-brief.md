# Brigadely website: inbound SEO execution brief for Claude Code

Version 1.0 · written 5 December 2026 · owner: Selim (CEO)

Put this file in the website repo at `docs/seo/execution-brief.md`. Then start Claude Code in the repo root and paste the kick-off prompt at the bottom of this file.

---

## 1. Your role and goal

You are working on the Brigadely marketing website, brigadely.com, as a senior full-stack engineer with technical SEO and conversion skills.

**Goal:** turn the website into an inbound sales engine. Search visitors should become trials, demo bookings and WhatsApp conversations, and each lead's source must be recorded so organic revenue can be measured.

Work in the phases below, in order. Stop at every **CHECKPOINT** and wait for Selim's approval before going on.

---

## 2. Company and positioning (read before you write any copy)

- Brigadely is **the financial operating system for African businesses**, starting with Nigeria.
- Core line: **"Every payment out of your business, on one ledger."**
- Brigadely pays everyone a business owes: employees (payroll), statutory bodies, suppliers, contractors and expense claims, and records each payment on one ledger.
- **Never describe Brigadely as "payroll software", "HR software" or "compliance software".** Payroll is how buyers find Brigadely, not what it is. You may *target* payroll keywords on product pages and buyer guides, but the copy must present Brigadely as the financial OS that includes payroll.
- Audience: founders, finance managers, CFOs, accountants and accounting firms in Nigerian businesses with 5 to 200 staff.
- Voice: British English. Clear, practical, specific, with Nigerian business context. Avoid: "seamless", "revolutionary", "game-changing", "unlock", "empower", "leverage", "delve", "cutting-edge", "in today's fast-paced world". Don't overuse em dashes.

---

## 3. Product truth table (the only product facts you may state)

These are the only product facts you may use. If copy needs a fact that isn't here, write a placeholder `TODO(selim): confirm …` and don't make the fact up.

Checked on the live site on 5 December 2026:

| Fact | Value | Status |
| --- | --- | --- |
| Free trial | 30 days ("30-day free trial on every plan") | **Confirm**: Selim to confirm 30 vs 60 days |
| Starter plan | 1–20 staff; ₦19,000/month or ₦228,000/year, + ₦2,800 per employee paid per month; PAYE remittance for 1 state | Live |
| Growth plan | 21–60 staff; ₦25,110/month or ₦301,320/year, + ₦2,500 per employee paid per month; PAYE remittance for all states and FCT | Live |
| Scale plan | 61–200 staff; ₦40,500/month or ₦486,000/year, + ₦2,000 per employee paid per month; PAYE remittance for all states and FCT | Live |
| Over 200 staff | "Talk to us" | Live |
| VAT | Prices exclude 7.5% VAT | Live |
| Pension remittance | Included on every plan | Live |
| NHF remittance | Coming in 2027 | Not live |
| NSITF remittance | Coming in 2027 | Not live |
| ITF | Not stated anywhere | **Confirm**: do not claim |
| Statutory *filing* (as opposed to remittance) | Not confirmed | **Confirm**: do not claim |
| Receivables / invoicing customers | Not a Brigadely feature | Never claim |
| Customer logos | Alveum, FBIS Tech, Ogentic AI, Qomat School, Uphiva | Live |
| Testimonials / case studies | None yet | Never invent. Build components that stay hidden until real content is added |
| Payroll processed | Over ₦10M (Oct 2026) | **Confirm** before showing publicly |

Keep these activities separate in all copy: **calculate → deduct → approve → pay → remit → file → reconcile**. Completing one does not mean the others happen. Don't write "filed" when you mean "remitted", and don't imply that approving a payment executes it.

---

## 4. Guardrails (non-negotiable)

1. **Never push to `main` and never deploy.** Netlify deploys `main` straight to production. Keep working on the branch that is currently checked out; don't create or switch branches. Run `git branch --show-current` first: if it returns `main`, stop and ask Selim which branch to use. Commit in small, clearly described steps. Push the branch or open a draft PR only when Selim says so.
2. **Read before you change.** Don't assume file paths, collection names or component names: find them in the repo.
3. **No invented facts.** No made-up features, prices, testimonials, customer numbers, partner names, regulatory claims, URLs or search volumes. Use `TODO(selim): …` placeholders, and list every one in the final report.
4. **Payload schema changes must be additive.** Add fields and collections; never delete or rename existing fields that hold content. If the project uses Payload migrations, generate one and show it to Selim before running it on any shared database. Never run migrations against production.
5. **Don't rewrite existing blog content.** You may change templates, metadata handling and internal-link components. Changes to a published article's text need Selim's approval: list them, don't apply them.
6. **No secrets in code.** Webhook URLs, WhatsApp numbers, GA4 IDs and CRM keys come from environment variables. Document each new variable in `.env.example`.
7. **Tax calculator inputs and results are never stored.** Salaries, rent, deductions and results stay in the visitor's browser. Full rules are in Phase F.
8. **Tax calculators stay hidden until reviewed.** They go behind a feature flag, are `noindex` and are left out of the sitemap and navigation until Selim turns them on.
9. **Quality gates before every checkpoint:** the build passes, lint passes, type-check passes, and tests pass, including the new unit tests.
10. **Accessibility:** every form field has a label; CTAs are real links or buttons; colour contrast passes AA. The brand primary colour is `#0a8754`.

---

## 5. Phases

### Phase A: discovery and audit (read-only)

Make no code changes in this phase. Produce `docs/seo/audit.md` covering:

1. **Stack facts:** Next.js version, router type, Payload version, where Payload config and collections live, the database adapter, how content is fetched (local API or REST), rendering mode per route (static, ISR or dynamic) and how publishing revalidates pages.
2. **Route inventory:** every public route, its template, and whether it comes from Payload or is hard-coded.
3. **Metadata per route:** title, description, canonical, Open Graph and robots. Flag duplicates, missing values and titles over about 60 characters.
4. **Indexing:** sitemap (exists? dynamic? which collections?), robots rules, www/non-www handling, trailing slashes, existing redirects (`next.config`, `netlify.toml`, `_redirects`, Payload redirects plugin).
5. **Structured data:** any JSON-LD present and its types.
6. **Claims inventory:** search all code and Payload seed/content files for `filed`, `file`, `60-day`, `60 days`, `30-day`, `NHF`, `NSITF`, `ITF`, `Basic`, `statutory`, `compliance`, `payroll software`, `HR software`. List every hit with its file, line and the problem.
7. **CTA inventory:** every CTA and where it links (signup URL, demo link, contact form, WhatsApp).
8. **Analytics:** what is installed (GA4, GTM, Plausible, Mixpanel or other) and which events already fire.
9. **Forms:** existing forms and where submissions go.
10. **Content model:** Payload collections and fields for posts, glossary, pages, authors and categories. Note whether a SEO plugin is installed (`@payloadcms/plugin-seo`).
11. **Internal links:** whether posts link to product pages and glossary terms, and whether related-post logic exists.
12. **Performance:** `next build` route sizes and any obviously heavy client bundles or unoptimised images.
13. **Recommendation list:** what you plan to change in Phases B–G, adjusted to what you found, with any items you'd drop or add, and why.

**CHECKPOINT A:** show the audit summary and the adjusted plan. Wait for approval.

### Phase B: single source of truth and technical SEO foundation

1. Create `src/config/site.ts` (or the repo's equivalent folder) holding: site name, base URL, trial length, signup URL, demo URL, WhatsApp number (from env) and default social image.
2. Create `src/config/pricing.ts` with the three plans from the truth table: monthly fee, annual fee, per-employee fee, staff range, PAYE coverage and VAT rate. Export a pure function `estimateMonthlyCost({ employees, billing })` that returns the plan, the platform fee, the per-employee total, VAT and the total. Add unit tests, including the plan boundaries at 20/21 and 60/61 staff, and over 200 staff (returns "talk to us").
3. Create `src/config/capabilities.ts` listing each statutory obligation (PAYE, Pension, NHF, NSITF, ITF) with `{ calculates, remits, files, status: 'live' | 'coming-2027' | 'unconfirmed', note }`. Fill it from the truth table; anything not confirmed is `'unconfirmed'`.
4. Replace every hard-coded trial length, price and plan name in the site with reads from these configs.
5. **Metadata:** a shared helper (e.g. `buildMetadata()`) used by every route's `generateMetadata`. It sets a unique title, description, canonical URL, Open Graph and Twitter tags, and robots. Add SEO fields to every public Payload collection (use `@payloadcms/plugin-seo` if it fits; otherwise add `meta` fields by hand).
6. **Sitemap and robots:** `app/sitemap.ts` built from Payload (posts, glossary, solutions, comparisons, live tools) with `lastModified` taken from `updatedAt`. Exclude drafts, `noindex` pages and flagged tools. Add `app/robots.ts` pointing to the sitemap.
7. **Canonical host:** confirm and enforce one host, and a consistent trailing-slash rule.
8. **Redirects:** set up a redirect mechanism (Payload redirects plugin or a config list). Add `TODO(selim)` entries for old pricing and plan URLs, since Selim must supply the old paths.
9. **Structured data:** a JSON-LD component, and:
   - `Organization` and `WebSite` on every page.
   - `SoftwareApplication` on the homepage and /pricing, with `offers` built from `pricing.ts` (NGN, excluding VAT). Add no `aggregateRating`: there are no reviews.
   - `BreadcrumbList` on nested routes.
   - `Article` on posts, with author, `datePublished` and `dateModified`.
10. **Posts:** add optional `lastReviewedAt` and `reviewedBy` fields to posts, and show "Last reviewed on …" on any post that has them.

**CHECKPOINT B:** show the diff summary, the rendered `<head>` of the homepage, /pricing and one blog post (fetched from a local `next start`), and `/sitemap.xml`. Wait for approval.

### Phase C: trust and claims fixes

1. Replace every incorrect claim found in the audit. In particular, replace "PAYE, Pension, NHF, NSITF, ITF filed on every run" with a `StatutoryCoverage` component rendered from `capabilities.ts`. It shows one row per obligation, in plain words. For example: "PAYE: calculated, deducted and remitted. 1 state on Starter, all states and FCT on Growth and Scale." / "NHF and NSITF: remittance coming in 2027." / "ITF: TODO(selim): confirm".
2. Homepage metadata:
   - Title: `Financial Operating System for Nigerian Businesses | Brigadely`
   - Description: `Pay salaries, remit PAYE and pension, pay suppliers and reimburse expenses from one ledger. Built for Nigerian businesses. {trialDays}-day free trial.` (Use the trial length from config.)
3. A `Testimonials` component and a `CaseStudy` Payload collection. Each renders **nothing** when it has no entries. Don't seed them with sample content on production data.
4. A `/security` page skeleton covering data protection (Nigeria Data Protection Act), roles and approval controls, audit trail, and payment infrastructure. Every specific statement is a `TODO(selim)` until Selim confirms it.

**CHECKPOINT C:** list every copy change, old text next to new, for Selim to approve.

### Phase D: conversion layer

1. **CTA component** with variants by funnel stage:
   - `educational`: a related guide or template.
   - `consideration`: see how it works, view pricing.
   - `decision`: start free trial, book a demo, chat on WhatsApp.

   Add a Payload rich-text block (or an equivalent) so editors can drop a CTA or a lead-magnet block into an article.
2. **WhatsApp CTA:** a `wa.me` link built from an env variable, with a pre-filled message that names the page, e.g. "Hi Brigadely, I'm interested in {page title}". It fires a `whatsapp_click` event.
3. **Lead capture (demo request):** a short form with name, work email, phone/WhatsApp, company and headcount band (1–20, 21–60, 61–200, 200+). It posts to a Next.js route handler that validates the input, then saves the person as a **Plunk contact** (see step 7, "Where leads are stored"), tagged `demo-request`. It then uses Plunk's transactional send to email the sales inbox (`SALES_NOTIFY_EMAIL`, env) with the lead's details and source. Add rate limiting and a honeypot field.
4. **Attribution:** on a visitor's first visit, store the landing page, referrer and UTM parameters in a first-party cookie (90 days). Attach them to every lead submission, and append them to signup links (the parameter names must match what the app accepts: `TODO(selim): confirm with the product team`).
5. **Analytics helper:** a `track(event, props)` wrapper for GA4 (ID from env). Events: `cta_click`, `whatsapp_click`, `demo_booked`, `trial_started` (as a signup-link click until the app confirms the signup), `tool_used` (tool name only: never amounts, salaries or results), `lead_magnet_download`, `newsletter_signup`, `form_submitted`. Load analytics only in line with a cookie notice; add a lightweight consent banner if none exists, because Nigerian data protection law applies.
6. **Blog template:** one CTA after the introduction (educational or consideration, depending on the post's category) and one at the end (decision). Add a sticky mobile bar with trial and WhatsApp on buyer-intent posts only.

7. **Email capture: the main lead net.** Most visitors aren't ready for a demo, so every page must give them a low-effort way to leave an email address. Build one reusable `EmailCapture` component with these variants:
   - **Lead-magnet download** (in articles and on /resources): email address required; first name, company and headcount band optional. The file is delivered on the thank-you state and by email.
   - **Newsletter signup** (blog footer, end of each post): email address only, with a one-line promise, e.g. "Monthly guide to payroll, payments and compliance for Nigerian businesses."
   - **Calculator follow-up** (on the PAYE and employee cost tools, shown after a result): "Get the 2027 employer compliance calendar and an alert when tax rules change." It collects the email address and, optionally, the headcount band. It **never sends the calculator's inputs or results** (see Phase F).
   - **Exit-intent or scroll prompt** on buyer-intent posts only: one per session, easy to dismiss, never on mobile as a full-screen pop-up.

   Behaviour:
   - Posts to a single route handler, `/api/subscribe`, which validates the address, checks a honeypot field and rate-limits, then:
     1. Creates or updates the contact in Plunk (API key from env). Check Plunk's current API docs for the contact endpoint and for how custom data is stored on a contact.
     2. Writes the variant, lead magnet or tool, headcount band, first-touch source and consent wording onto the contact as custom data.
     3. Triggers the matching Plunk event (e.g. `lead-magnet-download`, `newsletter-signup`, `calculator-followup`) so Plunk automations send the download and nurture emails.
   - Consent: a clear line under the field, e.g. "We'll email you this and occasional guides. Unsubscribe any time. Privacy policy." Store the consent wording and timestamp with the contact, in line with the Nigeria Data Protection Act. Don't pre-tick any box.
   - Success state: show the download link or a confirmation immediately, plus a soft next step ("See how Brigadely handles this" → the related product page).
   - Fires `lead_magnet_download` or `newsletter_signup` (add this event to the analytics helper), with variant and page only, never the email address.
   - Placement: the blog template places the newsletter variant at the end of every post. Editors can insert the lead-magnet variant through the Payload rich-text block from step 1.

   **Where leads are stored: Plunk only.**
   - Plunk is the single store for every email address and lead: demo requests, downloads, newsletter and calculator follow-ups. Selim chose this to keep Payload light.
   - **Add no `leads` collection or lead fields to Payload**, and don't write lead data to any other database.
   - The route handlers hold data only in memory while forwarding it to Plunk. **Never log email addresses, phone numbers or names** in server logs, Netlify function logs or error reports. Log only an outcome and a non-identifying reference.
   - If the Plunk API call fails, return a clear error to the visitor ("Something went wrong, please try again or message us on WhatsApp") rather than storing the lead somewhere else as a fallback.
   - Optional: if Selim later sets `LEAD_WEBHOOK_URL`, forward demo requests there as well, for example to a CRM. With no value set, skip this.

**CHECKPOINT D:** demo the flow on a local build: land with UTM tags → read a post → submit the demo form, then sign up through each `EmailCapture` variant. Show the contact and custom data as they appear in Plunk and the sales notification email, and confirm that the calculator variant carries no figures.

### Phase E: money pages

1. **`Solutions` Payload collection** for industry and audience pages. Fields: title, slug, hero, problems (a list), how Brigadely helps (each item links to a capability), proof (an optional testimonial reference), FAQ, CTA config and SEO. Template route: `/solutions/[slug]`.
2. Create drafts (not published) for:
   - `accounting-firms`: multi-client management, separate client records, monthly payroll and remittance across clients, what the firm sees versus the client, a partner route. Every multi-organisation capability claim is `TODO(selim): confirm`.
   - `schools`
   - `healthcare`
3. **`Comparisons` collection and template**, `/compare/[slug]`: a side-by-side table, "who each option is best for", and a "checked on" date field that is shown on the page. Draft `brigadely-vs-excel` (use no competitor facts). Create `brigadely-vs-bujeti` as an empty draft with `TODO(selim): verified competitor facts`.
4. **Pricing page:** add the cost estimator using `estimateMonthlyCost`. The user enters headcount and billing period; the page shows the plan, a breakdown and the total including VAT, then a trial CTA and a "talk to us" option above 200 staff. It fires `tool_used`.
5. **Product pages:** give each product page (payroll, statutory compliance, vendor payments, contractor payments, expenses, assets) a unique title and meta built around its keyword (e.g. "Payroll for Nigerian Businesses, on One Ledger | Brigadely"), plus an FAQ section and links to related guides and glossary terms. Keep the financial OS framing.

**Design:** follow section 8 (Deel as the design reference) for every page in this phase.

**CHECKPOINT E:** show the drafted pages in local preview, with their design notes. Selim reviews the copy before anything is published.

### Phase F: calculators (built behind a flag)

1. `src/lib/tax/ng-paye-2026.ts`: pure functions for annual and monthly PAYE under the 2026 rules. Keep the rules in a data object, not hard-coded in the logic: bands, rates, relief rules, effective date, source URLs, and a `reviewedAt: null` field. Mark every value `REQUIRES TAX REVIEW`. Selim's notes say the 2026 bands are 0% on the first ₦800,000, then 15/18/21/23/25%, with rent relief of 20% of rent capped at ₦500,000; these came from PwC and DLA Piper summaries, not the Act's text. Encode the band thresholds as `TODO(selim)` placeholders rather than guessing them.
2. Unit tests use worked examples that Selim will supply. Until then, add skipped tests named after the cases needed (e.g. ₦250k/month with no rent, ₦1m/month with ₦3m annual rent).
3. `/tools/paye-calculator` and `/tools/employee-cost-calculator` pages show:
   - The method in plain words.
   - The effective date and "last reviewed" date.
   - "Not tax advice."
   - A results table.
   - A CTA: "Run this automatically every month with Brigadely".

   Both pages sit behind the `NEXT_PUBLIC_ENABLE_TAX_TOOLS` flag, are `noindex` and are left out of the sitemap until the flag is on.
4. Don't build an ROI calculator.
5. **No storage of calculator data.** The PAYE and employee cost calculators must not save inputs or results anywhere:
   - Calculations run client-side only, as pure functions in the browser. There is no API route, server action or Payload call for them.
   - No Payload collection, database table, log line or error report (e.g. Sentry) may contain salary, rent, deduction or result values.
   - There is no `localStorage`, `sessionStorage` or cookie for calculator values, and they never go into the URL query string (where they would reach analytics and server logs).
   - The `tool_used` event carries only the tool name. It carries no amounts or bands.
   - The tool page has no lead form that sends results. Any "download as PDF" is generated in the browser. The calculator follow-up email capture from Phase D step 7 must appear after a result, and it sends the email address (and optional headcount band) only, never the figures.
   - Add a test that fails if the calculator module imports a fetch or server or Payload client, and state on the page: "Your figures stay on your device and are not saved."
   - Report how this is enforced at CHECKPOINT F.

**Design:** follow section 8 for the calculator layouts.

**CHECKPOINT F:** show the calculators locally with the flag on, and list exactly what the tax reviewer has to confirm.

### Phase G: internal linking and glossary

1. Extend the glossary collection with these fields: short definition (an answer of 40 words or fewer), why it matters in Nigeria, example, common mistake, related guide (relationship), related product page, and related terms (relationship). Render each field only when it is filled.
2. Add a `pillar` field to posts (financial operations, payroll, statutory, payables, expenses, contractors and cross-border, assets, multi-organisation, receivables education). The post template shows three related posts from the same pillar and links to that pillar's product page.
3. Breadcrumbs on posts, glossary entries, solution pages and comparison pages.
4. Write `docs/seo/internal-linking-report.md`: posts with no link to a product page, and glossary terms with no related guide. Don't edit post text.

**CHECKPOINT G.**

### Phase H: verification and hand-off

1. Run the build, lint, type-check and tests, and fix anything that fails.
2. Run `next start` locally, fetch the key pages, and validate:
   - Exactly one `<h1>` on each page.
   - Title, description and canonical present and unique.
   - The JSON-LD parses as valid JSON.
   - The sitemap lists only indexable URLs.
3. Run Lighthouse if it is available (`npx lighthouse` against the local server, mobile profile) for the homepage, /pricing and one post, and record the scores.
4. Write `docs/seo/changes.md`:
   - What changed, by phase.
   - New environment variables.
   - Every `TODO(selim)`, grouped by who must answer it (Selim, tax reviewer, product team).
   - Manual steps for Selim: Search Console, reindex requests, GA4 conversions, the webhook-to-CRM connection, and Netlify environment variables.
   - A suggested PR description.
5. Stop. Don't merge, push to `main` or deploy.

---

## 6. Kick-off prompt (paste into Claude Code)

```
Read docs/seo/execution-brief.md in full. It is your operating brief for this task and it overrides your defaults.

Stay on the branch that is currently checked out (if it is main, stop and ask me). Then run Phase A (read-only discovery and audit) and write docs/seo/audit.md. Make no code changes in Phase A.

Stop at CHECKPOINT A and show me the audit summary and your adjusted plan for Phases B–G. Do not continue until I approve.

Rules that always apply: never push to main or deploy; never invent product facts, prices, testimonials or URLs (use TODO(selim) placeholders); British English; Brigadely is "the financial operating system for African businesses", never "payroll software".
```

To continue after each checkpoint:

```
Approved. Proceed with Phase <X> as written in docs/seo/execution-brief.md, with these changes: <your notes or "none">. Stop at the next checkpoint.
```

---

## 7. Blog publishing pipeline: CMS only, no deploy

**Goal:** Claude Code loads new blog posts into Payload CMS as **drafts**. A content run must never create a git commit, a push, a Netlify build or a live page. Selim reviews each draft in the Payload admin and publishes it himself.

**Why this is possible:** Payload stores posts in its database, not in the git repo. Netlify deploys only when something is pushed to GitHub or when a build hook is called. So content written through Payload's API changes nothing in git and, provided no hook fires (step P1 checks), triggers no deploy.

### P1: audit how content reaches the live site (read-only)

Write the findings to `docs/seo/content-pipeline-audit.md`:

1. **Build hooks:** search the code for `build_hooks`, `api.netlify.com`, `NETLIFY_BUILD_HOOK` and any `fetch` inside Payload hooks (`afterChange`, `afterOperation`, `afterDelete`) on the posts collection or globals. Report exactly what fires and when.
2. **Drafts:** does the posts collection have `versions: { drafts: true }`? If not, a "draft" can't exist. In that case, propose adding drafts (an additive change, deployed once through a normal reviewed PR) and **stop**: don't import anything until drafts are live.
3. **How blog pages render:** Selim has confirmed that a published post already appears on the site without a build. Find the mechanism: dynamic rendering, ISR (`revalidate`), or on-demand `revalidatePath` / `revalidateTag` in a Payload hook. Record it, and don't change it. Then check the risk this creates: a post saved as published goes live straight away. Confirm that a **draft** save does not revalidate or appear on any public route, the sitemap or RSS.
4. **Which database:** do local development and production share the same database (`DATABASE_URI` / `DATABASE_URL`)? Say clearly whether running the dev server locally would write to production data.
5. **Field map:** every field on the posts collection (title, slug, excerpt, content/rich text type, featured image, author, category or pillar, SEO meta, publish date, FAQ, any custom blocks) and the rich text editor in use (Lexical or Slate).
6. **Things Selim must check in Netlify** (outside the repo): under Site configuration → Build & deploy → Build hooks, list any hooks and where they are used.

**CHECKPOINT P1:** show the findings. If any hook would deploy on a draft save, stop and propose the fix in step P2.

### P2: make draft saves deploy-safe (code change, reviewed once)

Published posts already appear without a build, so this step is expected to be unnecessary. Do it only if P1 finds either of these:

- **A Netlify build hook that fires on a save.** Remove it, because publishing doesn't need it. If something else depends on it, limit it to the moment a post becomes published: `doc._status === 'published' && previousDoc?._status !== 'published'`.
- **Draft saves that reach public pages.** This includes drafts revalidating or being listed on /blog, in the sitemap or in RSS. Fix the queries so public routes only read `_status: 'published'`.

Either fix goes through the normal branch → PR → Selim review → merge path. If P1 finds neither problem, skip P2: the pipeline then needs no deploy at all.

### P3: content-bot access

1. Ask Selim to create a dedicated Payload user, `content-bot`, with an API key (Payload supports API keys on auth collections through `auth: { useAPIKey: true }`; add it if it's missing, via the P2 PR).
2. Restrict that user's access: create and update on posts and media only, and it may never set `_status: 'published'`. Enforce this in the collection's `access` or a `beforeChange` hook, not just by convention.
3. Store credentials in `.env.local` only (gitignored): `PAYLOAD_URL=https://<admin host>` and `PAYLOAD_CONTENT_BOT_API_KEY=...`. Add the names, without values, to `.env.example`.

Prefer the **REST API against the live admin** over a Local API script with the production database URI. The REST route keeps production database credentials off the laptop and goes through Payload's access control.

### P4: the import script

Create `scripts/content/import-posts.ts` (run with `npx tsx`). It:

1. Reads Markdown files from `content/inbox/`. Add `content/inbox/` to `.gitignore` so posts are never committed.
2. Takes one file per article, with front matter:
   ```yaml
   title: ""
   slug: ""
   excerpt: ""
   pillar: ""            # must match the posts collection's options
   metaTitle: ""
   metaDescription: ""
   keyTakeaways: []      # list of strings
   faq:                  # list of {question, answer}
     - question: ""
       answer: ""
   advert:               # the pack's advert block
     name: ""
     label: ""
     heading: ""
     body: ""
     buttonLabel: ""
   featuredImage: ""     # optional path inside content/inbox/images
   reviewFlags: []       # e.g. ["tax review", "product confirmation"]
   scheduledFor: ""      # optional ISO date, stored only, never auto-published
   ```
   The body below the front matter is the article in Markdown. Map each front-matter field to the matching Payload field found in P1. A field with no match is reported, not dropped silently.
3. Converts the Markdown body to the editor's format. For Lexical, use `convertMarkdownToLexical` from `@payloadcms/richtext-lexical` with the project's own editor config, if the installed version exports it. Otherwise, write a minimal converter for headings, paragraphs, lists, links, bold and tables, and report anything it can't convert.
4. Uploads the featured image to the media collection, with alt text required: fail the article if alt text is missing.
5. **Upserts by slug:**
   - No existing post: create it with `_status: 'draft'`.
   - An existing **draft** with the same slug: update it.
   - An existing **published** post with that slug: skip it and report it. Never overwrite a published post.
6. Writes `reviewFlags` into a field the editor can see, or, if there's no suitable field, into the start of the draft as a clearly marked editor note to remove before publishing.
7. Runs as a **dry run by default** (`--dry-run` is the default; `--commit` writes to the CMS). The dry run prints, for each file:
   - The slug.
   - Create, update or skip.
   - The field mapping.
   - Any conversion warnings.
8. After a `--commit` run, writes `content/inbox/import-report.md` with each draft's Payload admin link, and moves imported files to `content/inbox/imported/`.
9. Never calls git or the Netlify API, and never makes HTTP requests to any host other than `PAYLOAD_URL`.

### P5: content-run rules (every time)

- No `git add`, `git commit`, `git push`, `netlify deploy` or build-hook calls during a content run.
- Every post goes in as a draft only; Selim publishes in the admin.
- Product claims follow the truth table in section 3. Any statement about NHF, NSITF, ITF or filing that contradicts it is flagged in the report, not imported as written.
- British English; Brigadely is the financial OS, never "payroll software".

### Kick-off prompt for a content run

```
Read section 7 of docs/seo/execution-brief.md. This is a content run: do not run git add, git commit or git push, do not deploy, and do not call any Netlify hook.

Run scripts/content/import-posts.ts in dry-run mode on content/inbox and show me the report. Flag any post that contradicts the product truth table in section 3. Wait for my approval, then run it with --commit so the posts go into Payload as drafts only. Finish by giving me the admin links from import-report.md.
```

First-time setup prompt (runs P1 to P4 once):

```
Read section 7 of docs/seo/execution-brief.md. On the branch that is currently checked out (if it is main, stop and ask me), run P1 (read-only audit) and stop at CHECKPOINT P1. Never push to main or deploy.
```

---

## 8. Design inspiration: Deel

Selim wants several new pages to draw design inspiration from comparable pages on Deel, a benchmark for Brigadely. Use Deel as a reference for **page structure, section order and UX patterns**, not for its look or its words.

### Rules

- **Borrow patterns, not assets.** Never copy Deel's text, headlines, illustrations, icons, photos, logos, fonts, colours or exact layouts, and never hotlink or download Deel files. Everything is rebuilt with Brigadely's own components, brand colour `#0a8754` and the site's existing design system.
- **No borrowed claims.** Deel's pages lead with big proof numbers (countries, customers, payroll processed). Brigadely shows a proof bar only with confirmed numbers from the truth table in section 3. If there are none, leave the bar out.
- **Fit for Nigeria and for mobile first.** Make pages light: no heavy animation, video backgrounds or large images above the fold. Many visitors will be on mobile data.
- **Brigadely's positioning still wins.** Deel sells global hiring; Brigadely is the financial OS for every outgoing payment. Adapt each pattern to that message.

### Reference map

Open each Deel page (with a web fetch, or ask Selim for screenshots if the fetch is blocked) and note its section order and patterns before building the matching Brigadely page.

| Brigadely page | Deel reference | Patterns to adapt |
| --- | --- | --- |
| `/tools/employee-cost-calculator` | https://www.deel.com/employee-cost-calculator/ | Inputs on the left or top, a cost breakdown beside them, a short explainer, an FAQ, cross-links to other tools |
| `/tools/paye-calculator` | https://www.deel.com/en-gb/take-home-pay-calculator/ | Gross-to-net breakdown, FAQ covering data sources and the calculator's limits (matches our "method, effective date, not tax advice" requirement) |
| `/tools` hub and the "other tools" strip on each tool page | https://www.deel.com/global-hiring-toolkit and the "other hiring tools" section on https://www.deel.com/employment-comparison/ | A card grid of tools, each with a one-line value statement |
| Glossary entry template (Phase G) | https://www.deel.com/glossary/payroll-burden/ | Table of contents, a direct definition first, sub-questions as H2s, an embedded tool card mid-article |
| `/compare/[slug]` and a future "Why Brigadely" page | https://www.deel.com/deel-vs-competitors/ | A side-by-side table of approaches, "how we're different" blocks. Keep it factual and dated, per Phase E |
| `/solutions/[slug]` (accounting firms, schools, healthcare) | Deel's solutions pages, e.g. https://www.deel.com/solutions/compensation/ | Problem-led hero, feature blocks tied to jobs, an FAQ, a closing CTA band |
| `/pricing` with the estimator | Deel's pricing page (find it in Deel's main navigation) | Plan cards, a "what's included" comparison, pricing FAQ |
| `/security` | Deel's Security and Trust Center pages (find them in Deel's footer) | Grouped trust topics, plain-language controls |
| Customer stories (once real ones exist) | Deel's customer stories (find them in Deel's navigation) | Outcome-led cards with a short quote and a few concrete numbers |

### Process

1. Before building each page in Phases E, F and G, write a short design note in `docs/seo/design-notes/<page>.md`. It covers:
   - The Deel page reviewed and the date reviewed.
   - The section order you propose for Brigadely.
   - Which patterns you are adapting and why.
   - What you are deliberately not borrowing.
2. Show the design notes at the relevant checkpoint, alongside the local preview.
3. Reuse existing site components first. Add a new component only when no existing one fits, and keep it in the site's design system folder.
