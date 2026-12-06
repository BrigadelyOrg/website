# Checkpoint B: single source of truth and technical SEO foundation

Date: 6 December 2026 · Branch: `main` (committed, not pushed) · Brief: `execution-brief.md`, Phase B

Checkpoint A decisions applied:
- The brand green is `#0a8754`.
- Prices are monthly ₦20,000 / ₦27,000 / ₦45,000, with 5 / 7 / 10% off for annual billing.
- The trial is 30 days.
- Klaviyo is removed.
- The unused fonts are deleted.
- `/glossary/firs-vs-sirs` redirects.
- The homepage title is "The Financial Operating System For Businesses".

## Commits

| Commit | What changed |
| --- | --- |
| `5763f00` | `/glossary/firs-vs-sirs` → `/glossary/nrs-vs-sirs` (permanent redirect) |
| `3246e9e` | Klaviyo removed; 11 unused font files (Diatype, Greycliff demo copies) removed from every page |
| `f6de0a4` | Brand green `#007a3d` → `#0a8754` everywhere (hover/dark shade `#076b43`), including the admin panel and web manifest |
| `9b997e8` | `lib/site.ts`: trial length, sign-in/demo/WhatsApp; `content/pricing.ts`: staff ranges, VAT, `estimateMonthlyCost()` with tests; `content/capabilities.ts`; new homepage title and description |
| `64b1ae2` | Calendly loads only when a booking button is used |
| `5afeeeb` | `lib/metadata.ts` `buildMetadata()` used by every route |
| `58ce649`, `d8498b6` | `app/robots.ts` replaces `public/robots.txt`; Googlebot may now fetch optimised images |
| `20cf00b` | `lib/structured-data.ts`: WebSite and Organization on every page, SoftwareApplication with plan offers on home and /pricing, breadcrumbs on product pages and /pricing |
| `43c74ba`, `a72fe68` | CMS: Redirects collection (auto-filled when a published slug changes) and a 1200×630 share-image crop; migration `20261206_023112_seo_foundation` |
| `b0576a4` | The five pre-existing lint errors fixed |
| `5888501` | Navigation dropdown text wraps again (it overflowed at narrower desktop widths) |
| `eec48b3` | Code and the glossary seed use the `nrs-vs-sirs` slug |

## Phase B items

1. **Site constants** (`lib/site.ts`):
   - Site name, base URL, sign-up, sign-in and demo URLs.
   - `TRIAL_DAYS = 30`, with `TRIAL_LABEL` ("30-day free trial") and `TRIAL_CTA` ("Start free - 30 days").
   - `WHATSAPP_NUMBER` from `NEXT_PUBLIC_WHATSAPP_NUMBER` (documented in `.env.example`; empty until set).
   - The default share image.
2. **Pricing** (`content/pricing.ts`):
   - Plans now have numeric `minStaff` and `maxStaff`, plus `VAT_RATE` (7.5%).
   - `estimateMonthlyCost({ employees, billing })` returns the plan, platform fee, per-employee total, VAT and total, or "talk to us" above 200 staff.
   - Extra logins and transaction fees are left out because they depend on usage, not team size.
   - 22 Vitest tests cover the 20/21, 60/61 and 200/201 boundaries, both billing periods, VAT rounding and invalid input (`npm test`).
3. **Capabilities** (`content/capabilities.ts`): PAYE, pension, NHF, NSITF and ITF, each with `calculates`, `remits`, `files`, `status` and `note`. Values:
   - PAYE and pension: calculated and remitted.
   - NHF and NSITF: remittance coming in 2027.
   - ITF, and every "files" value: `unconfirmed`, with TODO(selim) markers.
4. **No hard-coded values left:**
   - Every trial mention, every app link, the plan names in the pricing description and the worked example's plan read from the config.
   - The sign-up buttons in the header, hero, How it works and closing CTA were a button or div inside a link. They are now real links.
5. **Metadata** (`lib/metadata.ts`): every route gets a full title, description, canonical, Open Graph and Twitter tags with an image, and robots.
   - CMS SEO titles are tidied (stray spaces).
   - The privacy and terms descriptions no longer say "HR and payroll platform".
   - The unverified `@brigadely` X handle is no longer declared.
6. **Sitemap and robots:**
   - The sitemap was already dynamic and built from Payload.
   - `/robots.txt` now comes from `app/robots.ts`. The old file's `Allow: /_next/image/` never matched image URLs, so `Disallow: /_next/` blocked Googlebot from every optimised image.
7. **Canonical host:** already enforced (apex host, no trailing slash). The `http://www` two-hop chain is a Netlify domain setting.
8. **Redirects:**
   - `next.config.mjs` holds the fixed list, with a TODO(selim) for old pricing URLs.
   - /admin → Redirects holds the CMS list.
   - When a published article's or glossary term's slug changes, a redirect is added automatically. Older redirects are repointed (no chains), and a redirect away from a live URL is removed.
   - Tested locally: rename to v2, then v3, then back, then a rename as a draft.
9. **Structured data:** `lib/structured-data.ts`:
   - WebSite and Organization on every page.
   - SoftwareApplication with one offer per plan (NGN, excluding VAT, no ratings) on home and /pricing.
   - BreadcrumbList on product pages and /pricing.
   - BlogPosting's publisher points at the Organization by `@id`, and `dateModified` is never earlier than `datePublished`.
10. **Review fields on posts:** dropped at your request after Checkpoint B (not needed).

Added at Checkpoint A:
- Calendly's stylesheet and script load only when someone points at a booking button, instead of on every page.
- Uploads get a 1200×630 share crop. Images uploaded before this have no crop and are shared as uploaded; re-uploading the file in /admin → Media creates one.

## Database migration

`migrations/20261206_023112_seo_foundation.ts` is additive only:
- one new `redirects` table
- new nullable columns on `media` (the share crop)
- indexes

Up, down and up again were tested.

It was tested on a throwaway local Postgres only. Because `prodMigrations` is on, **it runs on the production database at the first deploy after you push.**

## Quality gates

- `next build`: passes.
- Type-check: passes.
- `npm run lint`: 0 errors (6 warnings, unused variables, pre-existing).
- `npm test`: 22 tests pass.
- In the browser (local build, desktop 1440 px and mobile 375 px; home, pricing, payroll, an article, a glossary term):
  - no horizontal overflow and no console errors
  - Calendly requests on page load: 0; after pointing at "Book a call": 2.

## Rendered output (local `next start` against a test database)

The article `/blog/test-article` is test content in the local database only.

```
### / (HTTP 200), <h1> count: 1
  title: The Financial Operating System For Businesses | Brigadely
  description: Pay salaries, remit PAYE and pension, pay suppliers and reimburse expenses from one ledger. Built for Nigerian businesses. 30-day free trial.
  robots: index, follow
  googlebot: index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1
  canonical: https://brigadely.com
  og:title: The Financial Operating System For Businesses | Brigadely
  og:description: Pay salaries, remit PAYE and pension, pay suppliers and reimburse expenses from one ledger. Built for Nigerian businesses. 30-day free trial.
  og:url: https://brigadely.com
  og:site_name: Brigadely
  og:locale: en_NG
  og:image: https://brigadely.com/og-image.png
  og:image:width: 1200
  og:image:height: 630
  og:image:alt: Brigadely: every payment out of your business, on one ledger
  og:type: website
  twitter:card: summary_large_image
  twitter:title: The Financial Operating System For Businesses | Brigadely
  twitter:description: Pay salaries, remit PAYE and pension, pay suppliers and reimburse expenses from one ledger. Built for Nigerian businesses. 30-day free trial.
  twitter:image: https://brigadely.com/og-image.png
  JSON-LD: WebSite, Organization, SoftwareApplication, FAQPage
  offers: Starter plan ₦20000/month (1-20 staff); Growth plan ₦27000/month (21-60 staff); Scale plan ₦45000/month (61-200 staff)
  third parties in HTML: calendly=false klaviyo=false googletagmanager=true, preloaded fonts=3

### /pricing (HTTP 200), <h1> count: 1
  title: Pricing and Plans | Brigadely
  description: Brigadely pricing in naira: Starter, Growth and Scale plans for Nigerian businesses. Flat transfer fees, pension remittance included and a 30-day free trial.
  robots: index, follow
  googlebot: index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1
  canonical: https://brigadely.com/pricing
  og:title: Pricing and Plans | Brigadely
  og:description: Brigadely pricing in naira: Starter, Growth and Scale plans for Nigerian businesses. Flat transfer fees, pension remittance included and a 30-day free trial.
  og:url: https://brigadely.com/pricing
  og:site_name: Brigadely
  og:locale: en_NG
  og:image: https://brigadely.com/og-image.png
  og:image:width: 1200
  og:image:height: 630
  og:image:alt: Brigadely: every payment out of your business, on one ledger
  og:type: website
  twitter:card: summary_large_image
  twitter:title: Pricing and Plans | Brigadely
  twitter:description: Brigadely pricing in naira: Starter, Growth and Scale plans for Nigerian businesses. Flat transfer fees, pension remittance included and a 30-day free trial.
  twitter:image: https://brigadely.com/og-image.png
  JSON-LD: WebSite, Organization, SoftwareApplication, BreadcrumbList
  offers: Starter plan ₦20000/month (1-20 staff); Growth plan ₦27000/month (21-60 staff); Scale plan ₦45000/month (61-200 staff)
  third parties in HTML: calendly=false klaviyo=false googletagmanager=true, preloaded fonts=3

### /blog/test-article (HTTP 200), <h1> count: 1
  title: How to Run Payroll in Nigeria | Brigadely
  description: A local test article for checking metadata, structured data and redirects.
  robots: index, follow
  googlebot: index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1
  canonical: https://brigadely.com/blog/test-article
  og:title: How to Run Payroll in Nigeria | Brigadely
  og:description: A local test article for checking metadata, structured data and redirects.
  og:url: https://brigadely.com/blog/test-article
  og:site_name: Brigadely
  og:locale: en_NG
  og:image: https://brigadely.com/api/media/file/payment-1200x630.png
  og:image:width: 1200
  og:image:height: 630
  og:image:alt: A payroll screen on a laptop
  og:type: article
  article:published_time: 2026-12-01T12:00:00.000Z
  article:modified_time: 2026-12-06T01:55:29.970Z
  article:author: Test Author
  article:section: Payroll
  twitter:card: summary_large_image
  twitter:title: How to Run Payroll in Nigeria | Brigadely
  twitter:description: A local test article for checking metadata, structured data and redirects.
  twitter:image: https://brigadely.com/api/media/file/payment-1200x630.png
  JSON-LD: WebSite, Organization, BlogPosting, BreadcrumbList
  BlogPosting: published 2026-12-01T12:00:00.000Z, modified 2026-12-06T01:55:29.970Z, publisher {"@type":"Organization","@id":"https://brigadely.com/#organization","name":"Brigadely"}
  third parties in HTML: calendly=false klaviyo=false googletagmanager=true, preloaded fonts=0

### Status and redirects
  /glossary/firs-vs-sirs -> 308 /glossary/nrs-vs-sirs
  /blog/test-article-v2 -> 308 /blog/test-article
  /blog/test-article-v3 -> 308 /blog/test-article
  /blog/no-such-article -> 404
  /no/such/page -> 404
  /pricing/ -> 308 /pricing
  /glossary/paye -> 200, h1=1
  /payroll -> 200, h1=1
  /privacy -> 200, h1=1
  /terms -> 200, h1=1
  /blog -> 200, h1=1
  /glossary -> 200, h1=1

### /robots.txt
User-Agent: *
Allow: /
Allow: /api/media/file/
Disallow: /admin
Disallow: /api/

Sitemap: https://brigadely.com/sitemap.xml

### /sitemap.xml: 43 URLs
  https://brigadely.com
  https://brigadely.com/pricing
  https://brigadely.com/payroll
  https://brigadely.com/statutory-compliance
  https://brigadely.com/contractor-payments
  https://brigadely.com/expense-management
  https://brigadely.com/vendor-payments
  https://brigadely.com/asset-management
  https://brigadely.com/blog
  https://brigadely.com/glossary
  https://brigadely.com/privacy
  https://brigadely.com/terms
  https://brigadely.com/blog/test-article
  + 30 glossary terms
```

## For Selim

- **Share images:** `public/og-image.png` and the six product share images still contain the old green. They are images, so they need re-exporting.
- **Homepage title suffix:** the title renders with " | Brigadely" added, like every other page. Say if you want the bare wording.
- **`/pricing` title:** unchanged ("Pricing and Plans | Brigadely"). A keyword-led title could come with the estimator in Phase E.
- **TODO(selim):**
  - Old pricing or plan URLs to redirect.
  - ITF, and whether Brigadely files any returns.
  - NHF and NSITF calculation today.
  - The WhatsApp number (`NEXT_PUBLIC_WHATSAPP_NUMBER` in Netlify).
