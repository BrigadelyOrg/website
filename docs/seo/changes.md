# SEO and inbound programme: changes and hand-off (Phase H)

Date: 6 December 2026 · Brief: `execution-brief.md` · Branch: `main`

| Phases | State |
| --- | --- |
| A (audit) and B (foundation) | **Committed** on `main` (17 commits, `5763f00` … `195a22e`), **not pushed** |
| C to H | **Uncommitted** in the working tree. Selim commits and pushes, and has chosen to push once at the end to save Netlify build credits |

Per-phase records:
- `audit.md`
- `checkpoint-b.md` … `checkpoint-g.md`
- `internal-linking-report.md`
- `design-notes/`

## What changed, by phase

**B. Foundation (committed)**
- **One source for site facts:**
  - `lib/site.ts`: trial length, sign-up, demo and WhatsApp links.
  - `content/pricing.ts`: plans, VAT, `estimateMonthlyCost()`.
  - `content/capabilities.ts`: what Brigadely does for each statutory obligation.
- **Metadata:** `buildMetadata()` gives every page its metadata.
- **robots.txt:** `app/robots.ts`, which no longer blocks Google from optimised images.
- **Structured data:** Organization and WebSite on every page, SoftwareApplication with plan offers, breadcrumbs.
- **Redirects:** a list in the CMS, filled automatically when a URL (slug) changes, plus `/glossary/firs-vs-sirs` → `/glossary/nrs-vs-sirs`.
- **Brand green** is now `#0a8754`, with a darker shade for small text on bone and mint.
- **Removed:** Klaviyo and 11 unused fonts. Calendly loads only when someone books.
- **Share images:** a 1200×630 crop is made on upload.
- **Lint:** the five lint errors are fixed.

**C. Claims**
- **Statutory copy:** every statement now reads from `capabilities.ts`, using Selim's answers: PAYE and pension are calculated, deducted, remitted and filed; NHF, NSITF and ITF come in 2027; multi-client access is live.
- **Glossary:** the closing card on all 29 terms is corrected.
- **Home page:** the hero, FAQ and persona tabs are corrected.
- **Product pages:** titles drop "Software".
- **Positioning:** "Trusted by growing businesses" replaces "operators across Africa".
- **New:**
  - the `StatutoryCoverage` panel;
  - the Case studies collection and Testimonials, hidden until an approved quote exists;
  - a `/security` skeleton, a 404 until switched on.

**D. Conversion**
- **Cookie banner:** GTM and GA4 now load only after consent.
- **Analytics:** a `track()` helper for the brief's events.
- **Attribution:** first-touch landing page, referrer and UTMs are attached to every lead and to sign-up links.
- **WhatsApp:** group link buttons.
- **Booking:** `/book-a-demo`, with leads saved in Plunk and a sales email.
- **Email capture:** a newsletter form in the footer and at the end of articles, plus lead-magnet and calculator variants.
- **CMS:** "Call to action" and "Lead magnet" editor blocks, and a Downloads library.
- **Articles:** a call to action after the introduction. Buyer-intent articles also get a mobile trial bar and a one-time prompt.
- **Safety switch:** no form appears until `PLUNK_PUBLIC_KEY` is set.

**E. Money pages**
- **Templates:** Solution pages and Comparisons collections and templates, with draft preview for signed-in CMS users.
- **Drafts:** `npm run seed:money-pages` creates the three solution drafts and the two comparison drafts.
- **Pricing:** the cost estimator replaces the worked example on /pricing.
- **Product pages:** keyword titles and a "Related guides" section on each.

**F. Calculators**
- **Pages:** the PAYE and employee cost calculators and a `/tools` hub, behind `NEXT_PUBLIC_ENABLE_TAX_TOOLS`.
- **Indexing:** `noindex` until the rules are reviewed.
- **PAYE:** band thresholds are TODO; the calculator refuses to give a figure until they are reviewed.
- **Privacy:** figures never leave the browser, enforced by a test.

**G. Linking**
- **Glossary fields:** why it matters in Nigeria, example, common mistake, related product page.
- **Article pillar:** drives related articles and the product link.
- **Breadcrumbs:** "Home" in the glossary's visible trail.
- **Calculator card** on PAYE-related terms, once the tools are live.
- **Report:** the internal-linking report.

**H. Verification fixes**
- **Contrast:** grey text darkened to pass WCAG AA on bone and black backgrounds.
- **Footer:** headings are now `<h2>`.
- **Decorative step numbers:** drawn with CSS.

## Verification (production-like local build, 6 December)

**Settings:** no Plunk keys, no WhatsApp link, calculators and /security off (what would go live today). A local test database with test content.

- **Build and checks:** `next build`, type-check and lint (0 errors, 5 warnings: unused variables in older files) pass. `npm test`: 59 pass, 3 skipped (the PAYE worked examples awaiting the tax reviewer).
- **Every sitemap URL (44):**
  - returns 200, with exactly one `<h1>`;
  - has a title, description and a canonical pointing to itself;
  - has JSON-LD that parses;
  - has no duplicate titles or descriptions and no `noindex`.
- **Hidden pages:** drafts, /tools and /security return 404 and are not in the sitemap.
- **Long titles:** in the local test data, 10 glossary fallback titles are over 60 characters. On the live site Selim has set shorter SEO titles for most of them.
- **Lighthouse (mobile):**

  | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
  | --- | --- | --- | --- | --- | --- | --- |
  | / | 73 | 100 | 100 | 100 | 2.4 s | 0 |
  | /pricing | 67 | 100 | 100 | 100 | 3.5 s | 0 |
  | /blog/(test article) | 64 | 100 | 100 | 100 | 3.7 s | 0 |
  | /payroll | 68 | 100 | 100 | 100 | 2.2 s | 0 |
  | /glossary/paye | 73 | 100 | 100 | 100 | 3.3 s | 0 |
  | /blog | 58 | 100 | 100 | 100 | 4.2 s | 0 |
  | /book-a-demo | 78 | 100 | 100 | 100 | 2.5 s | 0 |

  Treat the performance scores with care. This Mac's CPU benchmark was 465–1,076 (a normal desktop is about 1,500+), and most of the measured blocking time was "unattributable" machine overhead rather than the site's scripts (about 480 KB per page). Measure the live site with PageSpeed Insights after deploying.

## New environment variables (Netlify)

All of these are documented in `.env.example`.

| Variable | What it does | Secret? |
| --- | --- | --- |
| `PLUNK_PUBLIC_KEY` | Saves leads and starts Plunk automations. The forms appear only once it is set | no |
| `PLUNK_SECRET_KEY` | Sends the sales notification and checks whether a contact already exists | **yes** |
| `PLUNK_FROM_EMAIL` | Sender of the sales notification, on a domain verified in Plunk | no |
| `SALES_NOTIFY_EMAIL` | Where demo requests are announced | no |
| `LEAD_WEBHOOK_URL` | Optional: also POST demo requests as JSON (e.g. to a CRM) | **yes** |
| `PLUNK_API_URL` | Testing only; leave empty | no |
| `NEXT_PUBLIC_WHATSAPP_GROUP_URL` | The WhatsApp group invite link; buttons are hidden until it is set | no |
| `NEXT_PUBLIC_ENABLE_TAX_TOOLS` | `true` to show the calculators (after the tax review) | no |
| `ENABLE_SECURITY_PAGE` | `true` to show /security (after its facts are confirmed) | no |

`NEXT_PUBLIC_*` values are built into the pages, so changing them needs a new deploy.

## Database migrations

Five migrations, all additive. Each was tested up, down and up on a local database only. **They run automatically on the production database at the first deploy after you push.** Netlify and local `.env` share the same Neon database.

1. `20261206_023112_seo_foundation`: redirects table and the media share crop.
2. `20261206_024820_case_studies`: the Case studies table.
3. `20261206_031712_lead_capture`: Downloads (PDF uploads) and `posts.buyer_intent`.
4. `20261206_035902_money_pages`: the Solution pages and Comparisons tables.
5. `20261206_041833_linking_fields`: `posts.pillar` and the four new glossary fields.

Payload's generated `down()` steps dropped tables before their foreign keys and failed. Each file is corrected and commented.

## TODO(selim), by who answers

**Selim**
- **Old pricing or plan URLs** to redirect (`next.config.mjs`).
- **Customers outside Nigeria?** The logo heading can go back to "across Africa" (`content/customers.ts`).
- **Expansion markets** for the "Where does Brigadely operate?" FAQ (`lib/homepage-faqs.ts`).
- **USDC payouts live?** Mentioned on the home page, in the FAQ and on /contractor-payments; you chose to keep the claims for now.
- **Accounting firms draft:** how client records are kept apart, what the firm and the client each see and who approves, the partner programme, and how firms are billed.
- **Healthcare draft:** how variable allowances are entered each month.
- **Bujeti comparison:** verified competitor facts, the rows and a checked-on date.
- **/security facts** (`content/security.ts`):
  - compliance with the Nigeria Data Protection Act;
  - where data is stored, and encryption;
  - roles, approvals, records kept;
  - banking and payment partners.
- **Tools and accounts:**
  - Plunk: keys, sending domain, automations.
  - The WhatsApp group link and the sales inbox.
  - Lead-magnet PDFs.
- **Newsletter opt-in:** whether to ask Plunk for double opt-in on newsletter signups.
- **Privacy policy:** updated on 6 December for Plunk, the website forms, the first-touch cookie and the consent banner (sections 3, 4, 5, 6, 10, 11 and 12). Have it checked legally before it goes live.
- **Share images:** `public/og-image.png` and the six product share images still contain the old green, and two product images show NHF amounts.

**Tax reviewer** (`checkpoint-f.md` has the full list)
- **PAYE:** the band thresholds; the 0% first ₦800,000 and 25% top rate; rent relief (20%, cap ₦500,000); pension and other deductions; the effective date; source links.
- **Employer rates:** pension 10%, NSITF 1%, ITF 1% and who it applies to.
- **Tests:** three worked examples with expected figures, to switch the skipped tests on.

**Product team**
- **Sign-up link tags:** which parameter names the app reads from them (`utm_*` are passed today; `lib/attribution.ts`).
- **Calendly:** confirm it sends the "booked" message used for `demo_booked`, or move booking into the app.

## Manual steps for Selim, in order

1. **Review and commit** the working tree, then push `main`. Netlify deploys and runs the five migrations.
2. **Netlify:** set the environment variables above. Plunk and WhatsApp can wait; until they are set, no forms or WhatsApp buttons appear. Redeploy after changing `NEXT_PUBLIC_*` values.
3. **Plunk:**
   - Verify the domain (DKIM CNAMEs, SPF `include:`, bounce MX).
   - Create the keys.
   - Set up automations for `newsletter-signup`, `lead-magnet-download` (email `{{download_url}}`), `calculator-followup` and `demo-request`.
4. **Run the seed** with `npm run seed:money-pages` (writes drafts to the production database). Then preview and finish the drafts in /admin → Pages.
5. **In /admin:**
   - **Articles:** fix the "60-day trial" sentence and the three-way-match automation claim.
   - **Promo:** update the "Statutory compliance" promo text and point its link to /statutory-compliance.
   - **Internal linking:** work through `internal-linking-report.md` (pillars, in-text links, related guides on glossary terms).
   - **Buyer-intent:** tick it on comparison and "how to choose" articles.
6. **Search Console:**
   - Resubmit the sitemap.
   - Use **URL Inspection → Request indexing** for the home page, /pricing, /glossary/nrs-vs-sirs and the six product pages.
   - After the redirect deploys, check `/glossary/firs-vs-sirs` shows as redirected.
7. **GA4:**
   - Mark `demo_booked`, `trial_started`, `form_submitted`, `newsletter_signup`, `lead_magnet_download` and `whatsapp_click` as key events.
   - Register `cta_label`, `placement` and `tool` as custom dimensions if you want them in reports.
   - Expect lower numbers: only visitors who accept cookies are counted now.
8. **Optional CRM:** set `LEAD_WEBHOOK_URL` to the CRM's webhook (Zapier, Make, HubSpot…) to copy demo requests there.
9. **Tax tools:** after the tax review, fill in `lib/tax/*`, set `reviewedAt`, set `NEXT_PUBLIC_ENABLE_TAX_TOOLS=true` and redeploy.
10. **Performance:** run PageSpeed Insights on the live home page, /pricing and a busy glossary term.

## Suggested PR description

> **SEO and inbound programme: Phases A–H**
>
> - **Technical SEO:**
>   - One metadata helper for every page.
>   - robots.txt that lets Google fetch images.
>   - Organization, WebSite, SoftwareApplication (with plan offers), breadcrumb and FAQ structured data.
>   - Automatic redirects when a CMS slug changes.
>   - Brand green `#0a8754`, with AA contrast fixes.
> - **Claims:** statutory copy now comes from `content/capabilities.ts`. PAYE and pension are filed and remitted; NHF, NSITF and ITF come in 2027. The false NHF/NSITF/ITF line on every glossary page is fixed.
> - **Conversion:**
>   - Consent banner (GTM only after consent) and first-touch attribution.
>   - Demo request page; newsletter and lead-magnet capture.
>   - All leads go to Plunk only.
>   - WhatsApp group buttons; editor blocks for CTAs and lead magnets.
> - **Money pages:**
>   - Solution pages and comparisons (drafts via `npm run seed:money-pages`, preview for CMS users).
>   - Pricing cost estimator.
>   - Related guides on product pages.
> - **Calculators:** PAYE and employee cost, behind `NEXT_PUBLIC_ENABLE_TAX_TOOLS`, `noindex` until reviewed, figures never leave the browser (tested).
> - **Linking:** article pillars, new glossary fields, internal-linking report.
> - **Migrations:** five, all additive; they run on deploy.
> - **Checks:** build, type-check, lint (0 errors) and 59 tests pass. Every sitemap URL validated. Lighthouse SEO, best practices and accessibility 100 on seven key pages.
> - **Before merging:** see `docs/seo/changes.md` for environment variables and manual steps.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
