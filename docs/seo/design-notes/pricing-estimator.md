# Design note: /pricing cost estimator

**Deel page reviewed:** https://www.deel.com/pricing/ (structure only), 6 December 2026.

**Deel's section order:**
1. Hero with a "Find my plan" anchor.
2. Product tabs.
3. Plan cards with a "Most popular" badge and "What's included".
4. FAQ.
5. Stats band.
6. Logos at the bottom.

**Brigadely's /pricing order, unchanged apart from item 4:**
1. Hero with the Annual / Monthly switch.
2. The plan grid.
3. Logos and testimonials (hidden until real ones exist).
4. **The cost estimator, which replaces the static worked example** so the same numbers don't appear twice.
5. What every plan includes.
6. A closing CTA.

**The estimator:**
- **Input and options:** one input ("Employees you pay each month") and the same Annual / Monthly switch as the page; switching either one updates both.
- **Breakdown:** plan name, platform fee, employees × per-employee fee, salary transfer fees, VAT (7.5%), then the total a month including VAT. Above 200 staff it shows "Talk to us" (→ /book-a-demo).
- **Calculation:** `estimateMonthlyCost()` in `content/pricing.ts`, unit-tested at 20/21, 60/61 and 200/201 staff and for both billing periods.
- **Opening state:** 40 staff, which gives the old worked example's figure (₦129,000 a month before VAT on monthly billing).
- **Analytics:** sends `tool_used` once, with the tool name only.

**Not borrowed:**
- A "Find my plan" quiz (the estimator does that job).
- Product tabs (one product).
- The stats band.
