# Checkpoint C: trust and claims fixes

Date: 6 December 2026 · Branch: `main` · **Not committed** (Selim commits and pushes from Phase C on)

Phase C items:
- **C1 Claims:** every claim the audit flagged is fixed.
- **C2 Homepage metadata:** done in Phase B (your title, the brief's description).
- **C3 Testimonials:** a Testimonials section and a Case studies collection, hidden until a real, customer-approved quote is published.
- **C4 /security:** a skeleton page, hidden in production.

How statutory copy now works:
- `content/capabilities.ts` is the only place that says what Brigadely does for each obligation.
- Copy reads two names from it: `LIVE_REMITTANCES` ("PAYE and pension") and `COMING_2027_REMITTANCES` ("NHF and NSITF").
- When NHF and NSITF go live, changing their `status` there updates every sentence below.

## 1. Copy changes (applied, for your approval)

### Every glossary page (29 terms, 99% of search impressions)

| Where | Old | New |
| --- | --- | --- |
| Closing card headline | Automate {term} and every statutory obligation on one ledger. | Automate {term} on one ledger. (For NHF, NSITF, ITF and comparison terms: "Automate payroll and remittances on one ledger.") |
| Closing card text | Brigadely calculates, deducts and remits PAYE, pension, NHF, NSITF and ITF on every payroll run, so every obligation is tracked and met. | Brigadely calculates, deducts and remits PAYE and pension on every payroll run. NHF and NSITF remittance is coming in 2027. |

### Home page

| Where | Old | New |
| --- | --- | --- |
| Hero subheading | Staff, contractors, vendors, and every statutory obligation your business requires on a single ledger that calculates, remits, and files itself on every cycle. | Pay staff, contractors and vendors, and remit PAYE and pension, from a single ledger that records every payment as it happens. |
| Logo strip heading (also on product pages and /pricing) | Trusted by operators across Africa | Trusted by growing businesses |
| Platform intro | Brigadely is one record of everyone and everything you pay - staff, contractors, vendors, and every statutory obligation. One place it actually happens: the money moves, the remittances file, and the audit trail writes itself. | Brigadely is one record of everyone and everything you pay: staff, contractors, vendors and the authorities you remit to. One place where it actually happens: the money moves, the remittances go out, and the audit trail writes itself. |
| Platform card: Statutory compliance | Every statutory obligation your jurisdiction requires: calculated on each payroll run, remitted to the right authority, and filed on time - with a full audit trail. | PAYE and pension calculated on each payroll run and remitted to the right authority, with a full audit trail. NHF and NSITF remittance is coming in 2027. |
| Platform card: Contractor & USDC payouts | Pay contractors, remote hires, and diaspora employees in USDC - settled instantly, at near-zero cost, without a correspondent banking chain. Proof that the ledger operates beyond a single currency. | Pay contractors, remote hires and diaspora employees in USDC, with every payout recorded on the same ledger as your naira payments. |
| Who it's for, Founders: text | Run payroll, remit PAYE to the right state IRS, and pay contractors without a dedicated finance function. Brigadely handles the compliance so you can focus on growth. | Run payroll, remit PAYE and pension, and pay contractors without a dedicated finance function, so you can focus on growth. |
| Founders: checklist | Run payroll in under ten minutes · PAYE, Pension, NHF, NSITF, ITF filed on every run | Payroll in one approval, with payslips · PAYE and pension remitted on every run |
| CFOs: text | Own the full picture: every payment leaving the business - staff, vendors, and statutory obligations - reconciled to the last cent and auditable from one dashboard. | Own the full picture: every payment leaving the business, to staff, vendors and statutory bodies, recorded and auditable on one ledger. |
| CFOs: checklist | Reconciliation status by pay period · Audit trail for every statutory filing | Payment status for every pay period · Audit trail for every statutory remittance |
| Finance teams: text | A full statutory deduction ledger, automatic reconciliation, and clean audit trails across every pay period - so month-end close is never a scramble. | A full statutory deduction ledger and clean audit trails across every pay period, so month-end close is never a scramble. |
| Finance teams: checklist | Reconciliation status per statutory obligation · Audit-ready records for every filing | Remittance status for PAYE and pension · Audit-ready records for every remittance |
| Accountants: headline | Every client, one dashboard. | Clean records for every client. |
| Accountants: text | Manage payroll and compliance for multiple clients from one login. Per-client filing calendars, remittance records, and deadline alerts keep every account in order. | When your clients run payroll on Brigadely, every deduction, payment and remittance is recorded on their ledger, ready for your month-end review and year-end work. |
| Accountants: checklist | Per-client statutory filing calendars · Remittance records ready to export per client · Deadline alerts so nothing slips | PAYE and pension remittance records by pay period · Payment records ready to export · An audit trail for every payment |
| How it works, step 2 | …Payslips go to employees automatically. Every statutory obligation is queued for remittance. | …Payslips go to employees automatically. PAYE and pension are queued for remittance. |
| How it works, step 3 | Every subsequent cycle, Brigadely files your remittances and updates your ledger. … · Automatic remittance filing | Every subsequent cycle, Brigadely remits PAYE and pension and updates your ledger. … · PAYE and pension remitted every cycle |
| FAQ: Where does Brigadely operate? | Brigadely is live in Nigeria today, where we serve businesses across all 36 states and the FCT. Kenya, Ghana, and South Africa are in our pipeline. The ledger is built to handle multi-currency, multi-jurisdiction compliance, and cross-border payments - so as your business expands across Africa, Brigadely expands with it. | Brigadely is live in Nigeria today: the financial operating system for African businesses, starting with Nigeria. PAYE remittance covers 1 state on Starter; all states and the FCT on Growth and Scale. Pension remittance is included on every plan. |
| FAQ: outside Nigeria? | Today, our compliance modules are configured for Nigerian regulation, so businesses operating fully outside Nigeria aren't yet a fit. If you're a multi-country African business with Nigerian operations, the ledger already supports that. If you'd like to be first in line when we launch in your market, join the waitlist. | Today, Brigadely's payroll and statutory remittance work with Nigerian authorities, so businesses operating fully outside Nigeria aren't yet a fit. If you have operations in Nigeria, you can run them on Brigadely. To hear when Brigadely reaches your market, email info@brigadely.com. (There is no waitlist.) |
| FAQ: other currencies? | Yes. The ledger is currency-agnostic. Naira is supported today for local payments and statutory remittance; stablecoin (USDC) is supported for cross-border payouts, contractor payments, and diaspora hires. Additional African currencies will follow as we expand. | Yes. Naira is supported for local payments and statutory remittance, and USDC, a dollar stablecoin, for cross-border payouts to contractors and diaspora hires. |
| FAQ: who is it for? | …founders managing their first payroll, CFOs overseeing multi-entity groups, finance teams closing month-end, and accountants managing compliance across a client portfolio… | Brigadely is built for the people who run the money in African businesses: founders managing their first payroll, CFOs and finance teams closing month-end, and the accountants who advise them… |
| FAQ: vs accounting software | …deductions are calculated, filed, and remitted… | …deductions are calculated, deducted and remitted… |

The homepage compliance table (currently commented out on the home page) now takes its rows from `capabilities.ts`:
- PAYE and pension show "Live"; NHF and NSITF show "Coming in 2027".
- ITF is left out, and FIRS becomes the State Internal Revenue Service.
- Its intro no longer says "files".

### Menu and product pages

| Where | Old | New |
| --- | --- | --- |
| Menu: Statutory Compliance subtitle | PAYE, pension, NHF, NSITF & ITF | PAYE & pension remittance |
| /payroll title | Payroll Software for Nigerian & African Businesses \| Brigadely | Payroll for Nigerian Businesses, on One Ledger \| Brigadely (the brief's example) |
| /payroll card: Gross-to-net | …Brigadely applies pension, NHF and PAYE deductions to that structure… | …Brigadely applies pension and PAYE deductions to that structure… |
| /payroll ledger link: Statutory compliance | …become the PAYE, pension and NHF amounts you owe… | …become the PAYE and pension amounts you owe… |
| /payroll FAQ: net pay | …deducts the employee's pension contribution, NHF where it applies and PAYE… | …deducts the employee's pension contribution and PAYE… |
| /expense-management title | Business Expense Management & Reimbursement Software \| Brigadely | Expense Management & Staff Reimbursements \| Brigadely |
| /statutory-compliance description | Calculate PAYE, pension, NHF, NSITF and ITF on every payroll run, track remittances and keep an audit trail for your annual returns with Brigadely. | Calculate and remit PAYE and pension on every payroll run, see what is due to each authority and keep an audit trail for your annual returns. |
| /statutory-compliance hero text | Brigadely works out PAYE, pension, NHF, NSITF and ITF from the payroll you approve, records what is due to each authority and what has been remitted, and keeps the history… | Brigadely works out PAYE and pension from the payroll you approve, remits them, records what is due to each authority, and keeps the history… |
| /statutory-compliance card: NHF, NSITF and ITF | …Brigadely calculates each one that applies to your business and shows the amount due for the period. | …NHF and NSITF remittance is coming to Brigadely in 2027. |
| /statutory-compliance, new | (none) | A "What Brigadely does today" panel under the authorities table: PAYE (Live), Pension (Live), NHF and NSITF (Coming in 2027). ITF is not shown until confirmed. |
| /llms.txt | Same facts, now read from `capabilities.ts` | |

### Promo seed (`scripts/seed-promos.ts`, only used on an empty database)

| Old | New |
| --- | --- |
| Every statutory obligation, on one ledger / Brigadely calculates, remits and files every statutory deduction your jurisdiction requires on each payroll run, with a verifiable audit trail for every filing. / button to `/#compliance` | PAYE and pension, on one ledger / Brigadely calculates, deducts and remits PAYE and pension on each payroll run, with an audit trail for every remittance. NHF and NSITF remittance is coming in 2027. / button to `/statutory-compliance` |

## 2. CMS content: please change in /admin (not edited, per guardrail 5)

| Where | Text | Suggested change |
| --- | --- | --- |
| Article: Payroll compliance in Nigeria (2026) | "Brigadely's free 60-day trial opens every module, with no commitment." | "Brigadely's free 30-day trial opens every module, with no commitment." |
| Article: Three-way match | "Brigadely automatically links every outgoing payment to its invoice, so your team never pays for unapproved or unreceived items." | Keep only if automatic invoice matching is live. Otherwise, for example: "On Brigadely, every vendor payment is recorded against its invoice and approval." |
| Promos → "Statutory compliance" | The live promo was seeded from the old text ("calculates, remits and files every statutory deduction…") with a button to `/#compliance`, which no longer exists on the home page | Use the new seed text above, and point the button at `/statutory-compliance` |

## 3. Other unconfirmed claims still on the site (your call: keep, change or remove)

These weren't in the audit's list, so I didn't change them:

1. **FAQ, trial:** "No credit card required. You can run live payroll during the trial period."
2. **FAQ, security:** "All financial and employee data is encrypted in transit and at rest. Access is role-controlled… a full audit log of every action." These are the same points as the /security TODOs.
3. **FAQ, onboarding:** "Most teams complete setup in under a day and run their first payroll within a week."
4. **How it works, step 1:** "Most teams are operational in under a day."
5. **USDC payouts:** on the home page, in the FAQ and on /contractor-payments (marked TODO in code).
6. **Images:** the /payroll and /statutory-compliance images and the promo image show NHF (and in one case NSITF and ITF) amounts. Their alt text describes the images accurately, so the images need re-exporting if NHF is not live.

## 4. Testimonials and case studies (C3)

- **Case studies** (under Content in /admin) holds:
  - the customer, an optional logo and the quote
  - who said it and their role
  - an optional confirmed outcome
  - an approval checkbox ("The customer approved this quote for publication")
- **Publishing rules:**
  - A quote can't be published without that box ticked.
  - Only admins can edit case studies.
- **Display:** the Testimonials section on the home page and /pricing shows up to six published, approved quotes. With none, it renders nothing.
- **Updates:** both pages refresh every 10 minutes and straight after a case study is saved, so quotes appear without a deploy. The build never queries the database for them.
- **Tested locally:**
  - An unapproved publish is refused.
  - An approved quote appears on both pages after saving.
  - Deleting it removes it again.
- **Migration:** `20261206_024820_case_studies` (additive; up, down and up tested locally).

## 5. /security skeleton (C4)

- **Content:** in `content/security.ts`, grouped into data protection (NDPA), roles and approval controls, audit trail and payment infrastructure, plus "Report a security issue" (security@brigadely.com, already in the privacy policy).
- **What it shows now:** only two statements are stated as fact:
  - the privacy policy link
  - "Each business gets a dedicated account number to fund its Brigadely wallet" (from the pricing page)

  Everything else is a TODO(selim) shown in an amber box.
- **Hidden in production:** a 404 unless `ENABLE_SECURITY_PAGE=true`, confirmed on a production build without it. When switched on it is still noindex, and it isn't in the sitemap or menus.
- **When everything is confirmed:** remove `noindex`, add it to the sitemap and link it from the footer.

## 6. Checks

- `next build` passes; type-check passes; lint has 0 errors; `npm test` passes 25 tests, including new tests for what may be claimed.
- On a local build:
  - No flagged phrase remains on the home page, /pricing, the six product pages, three glossary terms, an article or /security.
  - JSON-LD parses on all of them.
  - Each has one `<h1>`.
- The new sections were checked at 1280 px and 375 px wide.

## TODO(selim)

- ITF: what Brigadely does, if anything. Today it is never claimed.
- Whether Brigadely files any returns (as opposed to remitting).
- NHF and NSITF: calculated or deducted today, before 2027 remittance?
- USDC payouts: live?
- Multi-client access for accounting firms; filing calendars; deadline alerts.
- Customers outside Nigeria (the logo strip heading).
- Expansion markets for the "Where does Brigadely operate?" FAQ.
- The section 3 claims.
- The /security statements.
- Re-show the homepage compliance table? It is accurate now but still commented out.

## 7. Corrections after review (6 December 2026)

Selim's answers:
- PAYE and pension are **filed** as well as remitted.
- NHF, NSITF and ITF are neither calculated nor remitted yet; all three come in 2027.
- Multi-client access is live.
- Keep the section 3 claims as they are.
- Selim updates the CMS content himself.

Applied:
- **`content/capabilities.ts`:**
  - PAYE and pension are `files: "yes"`, noted "Calculated, deducted, remitted and filed".
  - NHF, NSITF and ITF are `coming-2027` for calculation and remittance.
  - The /pricing line now reads from here: "NHF, NSITF and ITF: coming in 2027".
- **Glossary card:** "Brigadely calculates, deducts, remits and files PAYE and pension for every payroll run. NHF, NSITF and ITF are coming in 2027."
- **Home hero:** "…and remit and file PAYE and pension, from a single ledger…"
- **Platform card:** "PAYE and pension calculated on each payroll run, remitted to the right authority and filed, with a full audit trail. NHF, NSITF and ITF are coming in 2027."
- **Who it's for:**
  - Founders: "PAYE and pension remitted and filed on every run".
  - CFOs and finance teams: back to "Audit trail for every statutory filing" and "Audit-ready records for every filing".
  - Accountants, back to multi-client:
    - Headline: "Every client, one dashboard."
    - Text: "Manage payroll and statutory remittance for multiple clients from one login. Every deduction, remittance and filing is recorded against each client, ready for your month-end review."
    - Checklist: "All your clients from one login", "PAYE and pension remitted and filed for each client", "Remittance records ready to export per client".
    - Filing calendars and deadline alerts are still not promised.
- **How it works, step 3:** "Brigadely remits and files PAYE and pension…", with the checklist line "PAYE and pension remitted and filed".
- **FAQ:**
  - "calculated, deducted, remitted and filed".
  - "Who is it for" again ends with "accountants managing compliance across a client portfolio".
- **/statutory-compliance:**
  - Description: "Calculate, remit and file PAYE and pension on every payroll run…"
  - Hero: "…remits and files them…"
  - The NHF, NSITF and ITF card: "Brigadely will calculate and remit all three from 2027."
  - The coverage panel shows PAYE and pension (Live) and "NHF, NSITF and ITF: Coming in 2027".
- **Homepage compliance table (still hidden):** ITF added as "Coming in 2027".
- **Promo seed and /llms.txt:** updated to match.

