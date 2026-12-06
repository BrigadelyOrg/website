# Checkpoint F: calculators (behind a flag)

> **Update, 6 December 2026:** the PAYE bands are filled in from PwC and KPMG, the worked examples are tested and the calculators are on by default. See section K of `changes.md`.

Date: 6 December 2026 · **Not committed** · Design note: `design-notes/calculators.md`

## Built

- **`lib/tax/ng-paye-2026.ts`:** PAYE as pure functions over a rules object.
  - The object holds the name, effective date, `reviewedAt: null`, sources, bands, rent relief and pension deduction, every value marked **REQUIRES TAX REVIEW**.
  - The band thresholds after the first ₦800,000 are `TODO(selim)` and left empty, not guessed.
  - Until they are filled in, `calculatePaye()` refuses to run, and the page says "This calculator is waiting for tax review."
- **`lib/tax/employee-cost.ts`:** employer cost = gross pay + employer pension (10% of basic, housing and transport) + NSITF (1%) + ITF (1%, when it applies). These are the rates the site already states on /statutory-compliance, also marked REQUIRES TAX REVIEW. Group life insurance is excluded and the page says so.
- **Pages:**
  - `/tools/paye-calculator`, `/tools/employee-cost-calculator` and a `/tools` hub.
  - Each shows the method in plain words, the effective date, the last-reviewed date ("Not yet reviewed"), "Not tax advice", an FAQ on sources and limits, the other tools, and "Run this automatically every month with Brigadely".
  - The calculator email follow-up appears only after a result.
- **Hidden until switched on:**
  - Without `NEXT_PUBLIC_ENABLE_TAX_TOOLS=true`, all three pages return 404.
  - With it on, each stays `noindex` and out of the sitemap until its rules have a `reviewedAt` date.
  - They are not in the navigation.
- **No ROI calculator.**

## How "figures are never stored" is enforced

1. **Calculation:** pure functions in `lib/tax/*`, called in the browser. There is no API route, server action or Payload call.
2. **State only:** the components keep figures in React state. They never use storage, cookies or the address bar.
3. **Guard test:** `lib/tax/no-storage.test.ts` scans the tax modules and every calculator component. It fails on fetch, XMLHttpRequest, sendBeacon, Payload or server imports, local or session storage, IndexedDB, cookies, URL parameters, or console logging.
4. **Analytics:** the same test checks that every `track()` call is `track(EVENTS.toolUsed, { tool: "…" })`, with the tool's name only.
5. **Email follow-up:** sends the email address and optional team size only. `/api/subscribe` drops any other field; a Phase D test sends a salary and checks it never reaches Plunk.
6. **On the page:** "Your figures stay on your device and are not saved."

On a local build, using the employee cost calculator made **0 network requests**. Analytics got `tool_used {"tool":"employee-cost-calculator"}` and no figures.

## What the tax reviewer must confirm

Fill these in (`lib/tax/ng-paye-2026.ts`, `lib/tax/employee-cost.ts`), then set `reviewedAt`:

1. **The PAYE bands:**
   - the upper limits of the 15%, 18%, 21% and 23% bands (currently empty);
   - that the first ₦800,000 is at 0%;
   - that the top rate is 25%.
2. **Rent relief:** 20% of annual rent, capped at ₦500,000. Who qualifies, and what proof is needed?
3. **Pension:** is the employee's pension contribution deducted before tax? Are other deductions (NHF, life assurance) also deducted, and should the calculator include them?
4. **The effective date** (1 January 2026), and **source links** to the Act's text and official guidance (the PwC and DLA Piper summaries behind Selim's notes, or better).
5. **Employer rates:**
   - employer pension at least 10% of basic, housing and transport;
   - NSITF 1% of total monthly pay;
   - ITF 1% of annual payroll for employers with five or more staff or ₦50 million or more turnover;
   - and whether anything else belongs in "employee cost".
6. **Three worked examples**, with the expected figures, to turn the skipped tests on:
   - ₦250,000 a month, no rent;
   - ₦1,000,000 a month with ₦3,000,000 annual rent;
   - ₦500,000 a month with 8% pension.

## To switch on

1. Complete the review above.
2. Set `NEXT_PUBLIC_ENABLE_TAX_TOOLS=true` in Netlify and rebuild.
3. The pages become indexable and enter the sitemap once `reviewedAt` is set.
4. Glossary terms about PAYE then show a card linking to the calculator (Phase G).
