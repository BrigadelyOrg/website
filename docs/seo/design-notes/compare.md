# Design note: /compare/[slug]

**Deel page reviewed:** https://www.deel.com/en-gb/deel-vs-competitors/rippling/ (structure only), 6 December 2026. Redesigned the same day after Selim's review ("terrible looking"), with the same design brief as the solution pages.

**Deel's section order:**
1. Hero: headline and a comparison visual.
2. Customer logos.
3. Six numbered categories. Each has a headline, a paragraph and a checklist of features, with a tick or cross per brand under each brand's logo.
4. Proof blocks and stats.
5. Closing band.

**Brigadely's section order:**
1. Split hero on bone with a faint grid:
   - Left: breadcrumb, "Compare" eyebrow, headline, intro, "Start free - 30 days" and "Book a demo".
   - Right: a frosted scorecard. It shows Brigadely vs the other option, then each category with its ticks and crosses at a glance; each category links to its table. A "Facts checked on {date}" pill sits below it (the date is required to publish).
2. Customer logos (only the five confirmed ones).
3. One numbered section per category (01, 02...). Each is a short table: the criterion, then Brigadely (on a mint column) and the other option, each with a tick, half tick or cross and the facts in words. Below md each row becomes a card with the two sides next to each other.
4. Full-bleed dark band, "Which one fits": two frosted cards saying who each option suits, including when the other option is the better fit.
5. FAQ, with an accordion and FAQPage data.
6. Closing Decide CTA.

**CMS fields (migration `20261206_055756_comparison_marks`):** each row has optional extras:
- **Category:** rows with the same category are grouped. With no category, a row goes under "Side by side".
- **Brigadely does this** and **The other option does this:** Yes, Partly or No.

Rows without marks still show their text, so older comparisons work unchanged.

**Adapted, and why:**
- **Numbered categories with ticks and crosses:** they let a reader scan Deel-style. The facts stay in words next to each mark, so nuance isn't lost.
- **"Partly" as well as yes and no:** a spreadsheet can work out PAYE, but only with formulas someone maintains.
- **A visible date:** facts about other products go out of date.

**Not borrowed:**
- Review badges, awards, metric tiles and testimonials (none confirmed).
- The other company's logo (its name is shown as text).
- Deel's text, images and colours.

**Content rule:** every statement and mark about another product must be checked on that product's own site and dated. `brigadely-vs-bujeti` stays an empty draft until Selim supplies verified facts.
