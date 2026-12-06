# Design note: /tools/paye-calculator, /tools/employee-cost-calculator, /tools

> **Update, 6 December 2026:** rebuilt for Brand Identity 2026. Each calculator opens with a worked example and shows its answer as one large figure on Brand Black, with a bar and a legend of every amount. The working, sources and check date sit below. See section K of `changes.md`.

**Deel pages reviewed (structure only), 6 December 2026:**
- https://www.deel.com/employee-cost-calculator/
- https://www.deel.com/en-gb/take-home-pay-calculator/
- https://www.deel.com/global-hiring-toolkit

Deel's calculator widgets are rendered in the browser, so their layout wasn't visible; the page order was.

**Deel's section order:**
1. Hero with a "back to all tools" link (no CTA).
2. Logo proof strip.
3. The calculator.
4. A strip of six other tools.
5. A two-question FAQ on data sources and limits.
6. Closing stats band.

**Brigadely's section order:**
1. Breadcrumb (Home › Tools › tool) and hero: headline and one sentence, no CTA.
2. **The calculator.** Inputs on the left, results on the right (stacked on phones). "Your figures stay on your device and are not saved" sits under the inputs. The email follow-up ("2027 employer compliance calendar") appears inside the results only once there is a result, and sends the email address and optional team size only.
3. **How it's calculated** (the method in plain words), beside a box with the rules' effective date, the last-reviewed date (or "Not yet reviewed"), the sources and **"Not tax advice."**
4. "Questions and limits": an FAQ on sources, what isn't covered, and whether figures are saved.
5. Other tools: the other calculator and the /pricing cost estimator.
6. Closing CTA: "Run this automatically every month with Brigadely" (trial and demo).

**The /tools hub:** a hero and one card per tool. Deel's resource cards and stats band are not used.

**Adapted, and why:**
- **Calculator first, method and limits right after:** the brief requires the method, dates and "Not tax advice", and they build trust.
- **The other-tools strip:** a cross-link pattern that keeps visitors on the site.

**Not borrowed:**
- The logo strip on tool pages (it would push the calculator below the fold on phones).
- The stats band.
- Lead capture before a result (Brigadely asks only after the visitor has their answer).
- Deel's text, images, colours and widget design.

**Privacy (enforced):**
- **Code:** calculations are pure functions in `lib/tax/*` and run in the browser. The components hold figures in React state only.
- **Test:** `lib/tax/no-storage.test.ts` fails if the tax modules or the calculator components contain fetch, XMLHttpRequest, sendBeacon, Payload or server imports, local or session storage, IndexedDB, cookies, URL parameters or console logging.
- **Analytics:** `tool_used` carries the tool name only, and the test checks every `track()` call.
