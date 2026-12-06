# Checkpoint E: money pages

Date: 6 December 2026 · **Not committed** (Selim commits and pushes)

Design notes:
- `design-notes/solutions.md`
- `design-notes/compare.md`
- `design-notes/pricing-estimator.md`

Deel was reviewed for structure only.

## Built

| Brief item | Built |
| --- | --- |
| E1 Solutions | **Solution pages** collection under a new "Pages" group in /admin. Fields: hero (eyebrow, headline, green phrase, body), problems, how Brigadely helps (each item linked to a product page), proof (a case study, shown only if published and customer-approved), FAQs, closing CTA (Consider or Decide) and SEO. Template at `/solutions/[slug]`, with breadcrumb and FAQPage data. |
| E2 Drafts | `npm run seed:money-pages` creates **drafts** of `accounting-firms`, `schools` and `healthcare`. It skips any slug that exists and never publishes. Claims follow the truth table and Selim's answers; unconfirmed points are `TODO(selim)` (accounting firms: 3, healthcare: 1). |
| E3 Comparisons | **Comparisons** collection and `/compare/[slug]`: side-by-side table, "who each is best for", FAQs, and a **"Checked on" date shown on the page and required before publishing**. Seeded drafts: `brigadely-vs-excel` (no competitor facts, only spreadsheets in general) and an empty `brigadely-vs-bujeti` ("TODO(selim): verified competitor facts"). |
| E4 Estimator | On /pricing the **cost estimator replaces the static worked example**: team size in; plan, platform fee, per-employee fees, salary transfer fees, VAT and total out. It follows the Annual / Monthly switch, shows "Talk to us" above 200 staff, has a trial CTA and sends `tool_used`. `estimateMonthlyCost()` now includes one salary transfer per employee (the worked example did); 42 tests pass. |
| E5 Product pages | Titles under 60 characters with the keyword: "PAYE & Pension Remittance for Nigerian Employers" and "Fixed Asset Tracking for Nigerian Businesses" (payroll and expenses were changed in Phase C). FAQs and glossary links already existed. **New:** a "Related guides" section with matching blog articles. Product pages refresh every 10 minutes and as soon as an article is saved. |

**Draft preview:** a "Preview" button on solution pages and comparisons in /admin opens `/api/preview?path=…`. It works only for signed-in CMS users and shows drafts with a "this page is a draft" banner and `noindex`. "Exit preview" returns to the public page. The public gets a 404 for drafts.

**Slug changes:** solution pages and comparisons get the same automatic redirects as articles. Published pages are in the sitemap; drafts never are.

## Checked on a local build

- **Public visitor:** drafts return 404 (`/solutions/accounting-firms`, `/compare/brigadely-vs-excel`). `/api/preview` without a CMS sign-in returns 401.
- **Signed-in preview:** all five drafts render with the draft banner, `noindex` and no horizontal overflow.
- **Estimator results:**
  - 40 staff, annual: Growth, ₦136,643 a month including VAT.
  - 10 staff, annual: Starter, ₦51,278.
  - 10 staff, monthly: ₦52,353.
  - 250 staff: "Let's talk".
  - The plan grid follows the same switch, and `tool_used` was sent once.
- **Related guides:** after saving the test article (category Payroll), /payroll showed "Related guides" with it. /statutory-compliance had none.

## Database migration

`20261206_035902_money_pages` (additive: solutions and comparisons tables). Up, down and up were tested locally.

## To go live: Selim

1. After deploying, run `npm run seed:money-pages`. It writes drafts to the database in `.env`, which is production.
2. Open each draft in /admin → Pages → Preview. Resolve the TODOs and publish when ready.
3. For `brigadely-vs-bujeti`, add rows only with facts checked on Bujeti's site, set "Facts checked on", then publish.
