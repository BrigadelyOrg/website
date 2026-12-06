# Brigadely website: SEO and conversion audit (Phase A)

Date: 6 December 2026 · Brief: `docs/seo/execution-brief.md` · Branch: `main` (no commits made)

Phase A was read-only. Nothing in the code, the CMS or the database was changed. Sources:

- The repository at commit `597a7f0` ("SEO fix").
- A production build (`next build`, pointed at a dummy database so it couldn't reach Neon).
- The live site: all 47 sitemap URLs fetched as raw HTML.
- Google Search Console through the service account the /admin dashboard already uses, read-only: 7 Nov to 4 Dec 2026, plus URL Inspection for five URLs.

---

## Summary: what matters most

1. **The pages Google likes most carry a false claim.** Glossary pages earn 99% of search impressions (41,363 in the last 28 days) and 159 of 168 clicks. Every glossary page ends with a call to action saying Brigadely "calculates, deducts and remits PAYE, pension, NHF, NSITF and ITF on every payroll run". NHF and NSITF remittance are not live, and ITF is unconfirmed.
2. **The homepage contradicts itself.** Its copy says Brigadely "files" every statutory deduction (filing is unconfirmed). Its compliance table marks PAYE and pension, which are live, as "Coming soon".
3. **A ranking URL now returns 404.** `/glossary/firs-vs-sirs` was renamed to `/glossary/nrs-vs-sirs` in the CMS with no redirect. Google still has the old URL indexed (453 impressions and 4 clicks in 28 days), and the new one is unknown to Google.
4. **There is no lead capture.** The only conversion paths are the sign-up link, a Calendly booking pop-up and `mailto:` links. There are no forms, no email capture and no WhatsApp link.
5. **Third-party scripts load without consent.**
   - GTM (GA4), Klaviyo and Calendly load on every page, and there is no cookie banner.
   - The privacy policy says analytics cookies need consent.
   - Klaviyo is not mentioned in the brief, which names Plunk as the only lead store.
6. **Mobile weight.** Every page preloads 14 font files. Eleven of them are never used. Six of those are "Fontspring DEMO" Greycliff files, which are evaluation copies.
7. **Two facts in the brief differ from the site.**
   - The brand green on the site is `#007a3d`, not `#0a8754`.
   - The truth table's monthly prices are the annual-billing prices. Monthly billing costs ₦20,000 / ₦27,000 / ₦45,000.
8. **Blog posts link to nothing.**
   - None of the 6 posts links to a product page, a glossary term or another post in its text.
   - None of the 29 glossary terms lists a related guide.
   - So the glossary's search traffic flows nowhere.

---

## 1. Stack facts

| Item | Finding |
| --- | --- |
| Next.js | 16.4.6, App Router, Turbopack. React 19.3.1 |
| Payload | 3.93.0. Config: `payload.config.ts`. Collections: `cms/collections/` (Posts, Glossary, Promos, Categories, Media, Users). Global: `cms/globals/ContentSettings.ts` |
| Editor | Lexical (`cms/editor.ts`): headings H2 to H4 only, internal links to posts and glossary terms, tables, and a Promo block |
| Database | `@payloadcms/db-postgres` on Neon. `push: false`, so schema changes go only through committed migrations in `migrations/` |
| Migrations in production | `prodMigrations` runs pending migrations **automatically when production starts**. Merging a migration to `main` applies it to the production database on the next deploy |
| Local database | `.env` points `DATABASE_URI` at a Neon database (pooled host in us-east-2). `TODO(selim): confirm whether Netlify uses the same database.` If it does, running `npm run dev` locally reads and writes production content |
| Media | S3-compatible storage (Neon object storage), served at `/api/media/file/…` |
| Content fetching | Payload **Local API** (`getPayload`) inside Next.js server code, wrapped in `unstable_cache` with tags `blog` and `glossary` and a 1-hour safety TTL |
| Revalidation | `afterChange` and `afterDelete` hooks on posts, glossary, categories, media, users and promos call `revalidateTag`. Every save, including drafts, expires the cache. Public queries filter `status = "published"`, so drafts never appear on any route |
| Drafts | No Payload versions or drafts. Posts and glossary terms have their own `status` field (`draft` / `published`). Where the brief says `_status`, this repo uses `status` |
| Hosting | Netlify (`@netlify/plugin-nextjs`). `netlify.toml` holds only secrets-scanner settings. The code calls no build hooks |
| Tests | None. No test runner is installed |
| Quality baseline | Build: passes. Type-check: passes (inside the build). Lint: 5 errors and 6 warnings, all pre-existing (see section 12) |

**Rendering per route** (from `next build`):

- Static: `/`, `/pricing`, the six product pages, `/privacy`, `/terms`.
- Dynamic, server-rendered from cached queries: `/blog`, `/blog/[slug]`, `/glossary`, `/glossary/[slug]`, `/sitemap.xml`, `/llms.txt`, and the catch-all 404.

---

## 2. Route inventory

| Route | Template | Source |
| --- | --- | --- |
| `/` | `app/(frontend)/page.jsx` | Hard-coded components |
| `/pricing` | `app/(frontend)/pricing/page.tsx` | Hard-coded; data in `content/pricing.ts` |
| `/payroll`, `/statutory-compliance`, `/contractor-payments`, `/expense-management`, `/vendor-payments`, `/asset-management` | `app/(frontend)/<slug>/page.tsx` → `components/features/FeaturePage.tsx` | Hard-coded; copy in `content/featurePages.ts` |
| `/blog` | `app/(frontend)/blog/page.tsx` | Payload (posts) |
| `/blog/[slug]` | `app/(frontend)/blog/[slug]/page.tsx` | Payload (posts) |
| `/glossary` | `app/(frontend)/glossary/page.tsx` | Payload (glossary) |
| `/glossary/[slug]` | `app/(frontend)/glossary/[slug]/page.tsx` | Payload (glossary) |
| `/privacy`, `/terms` | `app/(frontend)/privacy/page.jsx`, `terms/page.jsx` | Hard-coded |
| `/sitemap.xml` | `app/(frontend)/sitemap.ts` | Hard-coded pages plus Payload |
| `/llms.txt` | `app/(frontend)/llms.txt/route.ts` | Hard-coded plus Payload |
| `/robots.txt` | `public/robots.txt` | Static file |
| `/admin`, `/api/*` | `app/(payload)/` | Payload |

Live content: 6 published posts and 29 published glossary terms.

---

## 3. Metadata per route (live site, 6 December)

Every one of the 47 sitemap URLs returns 200. Each has one `<h1>`, a self-referencing canonical, a description, an Open Graph image and `index, follow`. No two pages share a title or a description.

| Route | Title (length) | Flag |
| --- | --- | --- |
| `/` | Payroll & Statutory Compliance in Nigeria \| Brigadely (53) | Phase C replaces it |
| `/pricing` | Pricing and Plans \| Brigadely (29) | Generic; no "Nigeria" or "naira" |
| `/payroll` | Payroll Software for Nigerian & African Businesses \| Brigadely (62) | Over 60 characters; says "Payroll Software" |
| `/statutory-compliance` | PAYE, Pension & Statutory Remittance for Nigerian Employers \| Brigadely (71) | Over 60 characters |
| `/contractor-payments` | Pay Contractors & Remote Teams in Naira or USDC \| Brigadely (59) | USDC not in truth table |
| `/expense-management` | Business Expense Management & Reimbursement Software \| Brigadely (64) | Over 60 characters; says "Software" |
| `/vendor-payments` | Vendor & Supplier Payments with WHT Compliance \| Brigadely (58) | |
| `/asset-management` | Fixed Asset Tracking & Depreciation for Businesses \| Brigadely (62) | Over 60 characters |
| `/blog` | Blog: Resources and insights \| Brigadely (40) | Generic; description only 86 characters |
| `/glossary` | Nigerian Payroll, Tax & Finance Glossary \| Brigadely (52) | |
| `/privacy`, `/terms` | Privacy Policy / Terms of Service \| Brigadely | |

**CMS entries:** the SEO tab has been filled in for most glossary terms since 27 November. Remaining issues:

- **Blog posts:**
  - 4 of 6 use their excerpt as the search description (219 to 316 characters), so Google truncates it.
  - 2 titles are over 60 characters: "How to Automate PAYE, Pension, and Statutory Remittances in Nigeria" (79) and "Three-Way Match: How to Stop…" (70).
- **Glossary descriptions:** 2 are still over 160 characters: `consolidated-relief-allowance` (335) and `severance-pay` (324).
- **Inconsistent glossary title endings:**
  - 4 terms end "| Brigadely Glossary" (the SEO tab's auto-generate button). The rest end "| Brigadely".
  - 4 titles have trailing spaces.
  - 1 has no brand.
  - "What is" and "What Is" are mixed.
- **Social share images:** CMS uploads are shared at full size because the Media collection makes no resized copies. One is 6240×4160 and 4.1 MB. Two are square, and one post uses the Brigadely logo as its cover.

---

## 4. Indexing

| Check | Finding |
| --- | --- |
| Sitemap | `app/(frontend)/sitemap.ts`, dynamic. Lists hand-written pages with fixed dates and published posts and terms with `lastModified` from `updatedAt`. Drafts excluded. 47 URLs |
| Robots | Static `public/robots.txt`: allows `/api/media/file/`, `/_next/static/` and `/_next/image/`; disallows `/api/`, `/_next/` and `/admin/`; points to the sitemap. There is no `app/robots.ts` |
| Host | `https://brigadely.com`. `https://www` → apex (301). `http` → `https` (301). `http://www` takes two hops (→ `https://www` → apex). That chain is a Netlify domain setting, not code |
| Trailing slash | None. `/pricing/` → `/pricing` (308). Consistent |
| Redirects | One, in `next.config.mjs`: `/resources` → `/blog`. No `_redirects` file, no redirects in `netlify.toml`, no Payload redirects plugin |
| Broken URL | `/glossary/firs-vs-sirs` → 404 (renamed to `nrs-vs-sirs`). Still indexed by Google with traffic; the new URL is unknown to Google |
| Google coverage | The three posts published 21 to 23 November are now indexed (crawled 2 December). On 27 November, 45 of 48 URLs were indexed |

---

## 5. Structured data

| Page | JSON-LD types |
| --- | --- |
| Every page | `WebSite` (with `@id`, publisher linked to the Organization by `@id`) |
| `/` | `Organization` (Ibadan address, Nigeria as area served, contact point, social profiles), `SoftwareApplication` (no `offers`, no ratings), `FAQPage` |
| Product pages | `FAQPage` |
| `/glossary` | `DefinedTermSet` |
| Blog posts | `BlogPosting`, `BreadcrumbList`, `FAQPage` when the post has FAQs |
| Glossary terms | `DefinedTerm`, `BreadcrumbList`, `FAQPage` |
| `/pricing` | `WebSite` only |

All blocks parse as valid JSON. Gaps:

- `BlogPosting.publisher` repeats the organisation instead of pointing to its `@id`.
- Authors have no `url`.
- Two posts have a `datePublished` later than their `dateModified`. For example, the payroll reconciliation post says published 23 November, modified 21 November.
- Product pages and `/pricing` have no `BreadcrumbList`.

---

## 6. Claims inventory

I searched code, seed scripts and live CMS pages for every term in the brief. Most hits for "statutory" and "compliance" are page names, glossary definitions or code comments, and are fine. "60-day", "60 days" and "HR software" have no hits in code. "Basic" appears only in glossary definitions of basic salary. The hits that are a problem are below.

**Site code**

| File:line | Text | Problem |
| --- | --- | --- |
| `components/glossary/GlossaryCTA.tsx:34` | "Brigadely calculates, deducts and remits PAYE, pension, NHF, NSITF and ITF on every payroll run" | NHF and NSITF not live; ITF unconfirmed. Shown on all 29 glossary pages |
| `components/WhoItsFor.jsx:25` | "PAYE, Pension, NHF, NSITF, ITF filed on every run" | Filing unconfirmed; NHF and NSITF not live; ITF unconfirmed |
| `components/WhoItsFor.jsx:24` | "Run payroll in under ten minutes" | Unverified figure |
| `components/WhoItsFor.jsx:39`, `:53` | "Audit trail for every statutory filing", "Audit-ready records for every filing" | Filing unconfirmed |
| `components/WhoItsFor.jsx:49` | "automatic reconciliation" | Unconfirmed |
| `components/WhoItsFor.jsx:62`–`66` | Multiple clients from one login, per-client filing calendars, deadline alerts | Multi-organisation, filing calendars and alerts are unconfirmed |
| `components/Hero.jsx:44`–`46` | "a single ledger that calculates, remits, and files itself on every cycle" | Filing unconfirmed |
| `components/Hero.jsx:89` | "Trusted by operators across Africa" | `TODO(selim): confirm` customers outside Nigeria |
| `components/ComplianceTable.jsx:6`–`42` | Status "Coming soon" on every row, including PAYE and Pension; PAYE authority "State IRS / FIRS" | PAYE and pension are live. FIRS is now NRS. ITF has no confirmed status |
| `components/ComplianceTable.jsx:90`–`92` | "calculates, remits, and files every statutory deduction… audit trail for every filing. Currently live" | Filing unconfirmed; contradicts the table beside it |
| `components/ProductTour.jsx:57` | "calculated… remitted… and filed on time" | Filing unconfirmed |
| `components/ProductTour.jsx:86` | USDC payouts "settled instantly, at near-zero cost" | USDC is not in the truth table; speed and cost claims unverified |
| `components/ProductTour.jsx:131` | "the remittances file" | Filing unconfirmed |
| `components/HowItWorks.jsx:22`–`23` | "Brigadely files your remittances", "Automatic remittance filing", "Cross-border USDC payouts" | Filing unconfirmed; USDC not in truth table |
| `lib/homepage-faqs.ts:21` | "all 36 states and the FCT. Kenya, Ghana, and South Africa are in our pipeline" | Starter covers 1 state; expansion countries unconfirmed |
| `lib/homepage-faqs.ts:31` | USDC "supported for cross-border payouts" | Not in truth table |
| `lib/homepage-faqs.ts:46` | "deductions are calculated, filed, and remitted" | Filing unconfirmed |
| `content/navigation.ts:50` | Menu subtitle "PAYE, pension, NHF, NSITF & ITF" | Implies all five are handled |
| `content/featurePages.ts:177` | "Payroll Software for Nigerian & African Businesses" | Positioning: never "payroll software" |
| `content/featurePages.ts:571` | "…Reimbursement Software" | Positioning |
| `content/featurePages.ts:296`, `:302`, `:355`–`356` | Brigadely "works out" or "calculates" PAYE, pension, NHF, NSITF and ITF | Calculating NHF, NSITF and ITF is not in the truth table (`TODO(selim): confirm`) |
| `content/featurePages.ts:201`, `:231`, `:263` | Pension, NHF and PAYE deductions applied per payroll run | NHF deduction: `TODO(selim): confirm` |
| `content/featurePages.ts:442`–`563` | Contractor payments in Naira or USDC | USDC: `TODO(selim): confirm` (a TODO already sits at line 459) |
| `scripts/seed-promos.ts:35`, `:41` | Promo: "calculates, remits and files every statutory deduction"; image alt names NHF, NSITF and ITF remittances | Filing unconfirmed. The live promo text is in the CMS and needs checking in /admin |

**Live CMS content** (not edited; listed for your approval, per guardrail 5)

| Page | Text | Problem |
| --- | --- | --- |
| `/blog/payroll-compliance-nigeria-2026` | "Brigadely's free 60-day trial opens every module, with no commitment." | The trial is 30 days |
| `/blog/three-way-match-how-to-stop-paying-invoices-you-shouldn-t` | "Brigadely automatically links every outgoing payment to its invoice, so your team never pays for unapproved or unreceived items." | Automatic three-way matching is unconfirmed |

---

## 7. CTA inventory

| CTA | Where | Destination |
| --- | --- | --- |
| Sign up, Start free - 30 days | Header, mobile menu, hero, How it works, closing CTA, product pages, pricing, blog CTA, glossary CTA | `https://app.brigadely.com/signup`. Five components hard-code it instead of using `SIGNUP_URL`: Header, MobileNav, Hero, HowItWorks, ClosingCTA |
| Sign in | Mobile menu | `https://app.brigadely.com/signin` |
| Book a call / demo | Hero, closing CTA, product pages, pricing, blog CTA | Calendly pop-up `calendly.com/brigadely-info/30min` (`components/CalendlyButton.jsx`) |
| Contact | Footer | `mailto:info@brigadely.com` |
| Privacy, security, legal | Privacy and terms pages | `mailto:privacy@`, `security@`, `legal@brigadely.com` |
| Promo block | Inside articles (CMS) | Per promo; defaults to the sign-up URL |
| TOC button | Article sidebar (CMS setting) | Set in /admin → Content settings |
| WhatsApp | None | |

---

## 8. Analytics

- **GTM `GTM-NQPV8M79`:** loads on every public page and sends page views, including client-side navigations, to GA4 `G-4ZN7WY06BD`.
- **Direct GA4 tag:** an optional one exists behind `NEXT_PUBLIC_GA_MEASUREMENT_ID`. It must stay empty in production while GTM sends to the same property.
- **`cta_click` event:** fires for sign-up and booking clicks (`app/(frontend)/CtaTracker.tsx`, `lib/analytics/cta.ts`), with `cta_label` and `page_path`.
- **No other events.** Nothing fires for `whatsapp_click`, `demo_booked`, forms or tools.
- **Calendly:**
  - It doesn't report completed bookings to GA4.
  - Its widget posts a `calendly.event_scheduled` message to the page, which could fire `demo_booked`.
  - Its CSS and JS load on every page.
- **Klaviyo onsite script:** company `VbbBJB`, on every page. `TODO(selim): is Klaviyo in use, and does it show any sign-up forms?`
- **Search Console:** site verification meta tag present. The /admin dashboard reads GA4 and Search Console.
- **No consent banner.** GA4, Klaviyo and Calendly cookies are set without consent, while the privacy policy says analytics cookies need it.

---

## 9. Forms

- **No lead forms anywhere:** no demo form, newsletter, download or contact form.
- **The only `<form>` is the glossary search**, which filters in the browser.
- **Booking data goes to Calendly.**
- **Nothing is stored in Payload** apart from CMS content and admin users.

---

## 10. Content model

| Collection | Fields relevant to SEO |
| --- | --- |
| Posts | Title; cover image (required); excerpt; key takeaways; content (Lexical); FAQs; SEO tab (`meta.title`, `meta.description`, `meta.image`); slug (unique, generated from title); `status` (draft/published); publish date; read time; category (relationship, required); author (user) |
| Glossary | Term; short definition; content; FAQs; SEO tab; slug; `status`; category (select); related terms; related posts ("related guides") |
| Categories | Title, slug. There are no category pages |
| Media | Alt text (required). No resized image versions |
| Users (authors) | Name, role title, bio, avatar, role (admin/writer). No API keys |
| Promos | Name, label, heading, body, button label and URL, theme, image, status |
| ContentSettings (global) | Article table-of-contents button |

- **SEO plugin:** `@payloadcms/plugin-seo` is installed and used on posts and glossary. Its auto-generate settings are in `cms/seo.ts`.
- **Not in the CMS:** pages, solutions, comparisons, case studies, testimonials, redirects. All marketing pages are code.

---

## 11. Internal links

| Link type | State |
| --- | --- |
| Posts → product pages, glossary, other posts (in the text) | None in any of the 6 posts. One links to the homepage; one links to sign-up |
| Related posts | Yes: up to 3 from the same category, at the end of each post |
| Glossary → related terms | Filled in on every term |
| Glossary → related guides (posts) | Empty on all 29 terms |
| Glossary → product page | Yes: a callout from `content/glossaryFeatureMap.ts` |
| Product pages → glossary | Yes: a "Related glossary guides" section |
| Product pages → blog posts | None |
| Breadcrumbs | Posts and glossary terms (visible and in JSON-LD). The glossary's visible trail starts at "Glossary", not "Home" |

---

## 12. Performance

- **JavaScript:** about 680 KB per page uncompressed, on the static pages measured (home, pricing, payroll, statutory compliance). CSS is 86 KB. Next.js 16 no longer prints per-route sizes.
- **Fonts:** every page preloads 14 font files.
  - Only Inter (the sans-serif font) and Libre Baskerville (the serif heading font) are used.
  - The 5 ABC Diatype files (about 110 KB each, `.otf`) and the 6 Greycliff files (`Fontspring-DEMO-…otf`) are never used.
  - Together these come to roughly 0.7 MB on first load, on mobile data.
  - The Greycliff files are demo copies, which normally aren't licensed for a live website.
- **Third parties:** Calendly's stylesheet is render-blocking on every page. Calendly, Klaviyo and GTM scripts all load on every page, even where there is no booking button.
- **Images:**
  - Marketing images go through `next/image`, so they are resized and compressed.
  - `public/img/hr-cards.png` (1.5 MB) and `public/img/headcount-chart.png` (1.4 MB) are unused.
  - CMS share images are full-size uploads (section 3).
- **Lint errors (pre-existing):** `app/(frontend)/terms/page.jsx:19`–`20` (unescaped quotes, 4 errors) and `components/ui/carousel.jsx:80` (state set inside an effect).

---

## 13. Search performance (Search Console, 7 Nov to 4 Dec)

168 clicks and 41,363 impressions. Glossary pages: 99% of impressions and 159 clicks.

| Page | Impressions | Clicks | Click rate | Avg. position |
| --- | --- | --- | --- | --- |
| `/glossary/withholding-tax` | 9,183 | 5 | 0.1% | 9.1 |
| `/glossary/13th-month-salary` | 5,189 | 52 | 1.0% | 4.0 |
| `/glossary/gross-pay-vs-net-pay` | 4,114 | 8 | 0.2% | 9.0 |
| `/glossary/domiciliary-account` | 3,370 | 10 | 0.3% | 6.6 |
| `/glossary/expense-reimbursement` | 2,453 | 3 | 0.1% | 14.7 |

The glossary is where search visitors arrive. So the glossary template is the best place for the claims fix (Phase C), the email capture (Phase D) and links to product pages and guides (Phase G).

---

## 14. Adjusted plan for Phases B to G

### Changes to the brief

| Brief item | Adjustment | Why |
| --- | --- | --- |
| B1–B3 `src/config/*` | The repo has no `src/`. Use what exists: extend `lib/site.ts` (trial days, demo URL, WhatsApp number from env), keep `content/pricing.ts` as the pricing source and add `estimateMonthlyCost` beside it, and add `content/capabilities.ts` | One source of truth already exists for site constants and plans; a second would drift |
| B2 prices | The estimator uses the site's real model. Monthly billing: platform fee ₦20,000 / ₦27,000 / ₦45,000. Annual billing: 5% / 7% / 10% off the platform fee and extra logins. Per-employee fees: ₦2,800 / ₦2,500 / ₦2,000. Transfer and collection fees depend on volume, so the estimator leaves them out and says so | The truth table lists the annual-billing prices as "/month" |
| B2 tests | Add Vitest as a dev dependency | No test runner exists |
| B5 metadata | Add `buildMetadata()` and move every route onto it. Posts and glossary already have SEO fields | |
| B6 sitemap and robots | The sitemap exists and is dynamic: extend it for new collections. Replace `public/robots.txt` with `app/robots.ts` using the same rules | |
| B7 canonical host | Already enforced (apex, no trailing slash). Only the `http://www` two-hop chain remains: a Netlify setting, listed for you | Nothing to change in code |
| B8 redirects | Two parts. First, now: `/glossary/firs-vs-sirs` → `/glossary/nrs-vs-sirs`. Second: add `@payloadcms/plugin-redirects` (new collection, migration) and a hook that adds a redirect automatically when a post's or term's slug changes | Losing a ranking page to a slug change has already happened once |
| B9 structured data | As written, with every block linked by `@id`. Put the full `Organization` on the home page and a reference to it on every other page. Add `BreadcrumbList` to product pages and /pricing. Use the later of publish and update dates for `dateModified`, and link `publisher` by `@id` | |
| B10 | As written (additive migration) | |
| **Add to B** | Remove the 11 unused font files (including the demo-licensed Greycliff files). Load Calendly's CSS and JS only when a booking button is used. Add a 1200×630 share-image size to Media (migration) | Mobile speed; licence risk; oversized share images |
| C1 | As written, starting with the glossary CTA (seen on 99% of search landings). Also fix the compliance table: PAYE and pension show "Live" and FIRS becomes NRS | |
| C2 | Your title is 62 characters, so Google may cut it off. I suggest `Financial OS for Nigerian Businesses \| Brigadely` (48) or your wording as is. The description fits (about 140 characters with "30-day") | |
| C4 `/security` | Keep it `noindex` and out of the sitemap and navigation until the TODOs are filled in | A public page full of placeholders hurts trust |
| C, CMS content | Two live article sentences need your approval (section 6) | Guardrail 5 |
| D5 analytics | Extend the existing `lib/analytics/cta.ts` into `track()`. GTM stays the only GA4 loader. Add a consent banner with Google Consent Mode, and hold GTM, Klaviyo and Calendly until consent | A second GA tag double-counts; consent is required before tracking and the attribution cookie |
| D, `demo_booked` | Fire it from Calendly's `event_scheduled` message, as well as from the new demo form | Calendly is the current booking path |
| D7 `/resources` | `/resources` currently redirects to `/blog`. Building a lead-magnet page there means removing that redirect | |
| E5 product pages | FAQs and glossary links already exist. Remaining work: titles (four are over 60 characters, two say "Software") and links to related blog posts | |
| G1 glossary | `shortDefinition`, `relatedTerms` and `relatedPosts` already exist. Add only: why it matters in Nigeria, example, common mistake, related product page. Show a 40-word guide on `shortDefinition`, but don't enforce it, because most existing definitions are 30 to 55 words and enforcing it would block saves. Related product page: either move `content/glossaryFeatureMap.ts` into the CMS field or keep the code map. Not both | Avoid two sources |
| G2 pillar | Add the `pillar` select and switch related posts from category to pillar. Keep `category` (it holds content) | Guardrail 4 |
| G3 breadcrumbs | Already on posts and glossary. Add them to new solution and comparison pages, and add "Home" to the glossary's visible trail | |
| G4 report | Facts already known: 6 of 6 posts have no product-page link, and 29 of 29 terms have no related guide | |

### How schema changes will be tested

- New collections and fields need migrations: B8, B10, the Media image size, C3, E1, E3 and G1/G2.
- I'll generate them, test them only against a throwaway local Postgres, and never run `npm run migrate` with the `DATABASE_URI` in `.env`.
- Because `prodMigrations` is on, they reach production when you merge to `main` and Netlify deploys. You'll see each migration file before then.

### Section 7 (content pipeline), early findings

- No code calls a Netlify build hook.
- Drafts already work through the `status` field, and public routes only read published entries. The pipeline can use `status: "draft"` without adding Payload versions.
- A content-bot API key needs `auth: { useAPIKey: true }` on Users (a migration).

---

## Decisions needed at Checkpoint A

1. **Branch.** The checked-out branch is `main`. Which branch should Phases B to G be committed on?
2. **Brand colour.** The site uses `#007a3d`. The brief says `#0a8754`. Keep the site's colour, or switch everywhere?
3. **Prices.** Confirm the model in section 14: monthly ₦20,000 / ₦27,000 / ₦45,000, with 5 / 7 / 10% off for annual billing.
4. **Trial length.** You had the site changed from 60 to 30 days (commit `b3482fa`, 25 November), so I'll treat 30 as confirmed unless you say otherwise.
5. **Klaviyo.** Remove it (the brief says Plunk only), or keep it?
6. **Database.** Does Netlify use the same Neon database as your local `.env`?
7. **Fonts.** OK to delete the unused Diatype and Greycliff files?
8. **Redirect now.** OK to add the `/glossary/firs-vs-sirs` redirect first, as soon as there's a branch?

## TODO(selim) so far

- Is the Netlify `DATABASE_URI` the same database as local `.env`?
- Are any customers outside Nigeria ("Trusted by operators across Africa")?
- NHF deduction and NHF, NSITF and ITF calculation: live or not?
- USDC contractor payouts: live? (Mentioned on the homepage, in the FAQ and on /contractor-payments.)
- Multi-client accounts, filing calendars and deadline alerts for accounting firms: live?
- "Run payroll in under ten minutes": keep?
- Expansion to Kenya, Ghana and South Africa: can it be stated?
- Is Klaviyo in use?
- Live promo text in /admin → Promos: does it still say "files"?
- WhatsApp number, sales inbox, Plunk account and API key (Phase D).
- Signup-link parameter names the app accepts (product team, Phase D).
- Lead-magnet files (Phase D).
- Old pricing or plan URLs to redirect (Phase B).
