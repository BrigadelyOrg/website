# Design note: /solutions/[slug] and the "Who it's for" menu

**Deel pages reviewed (structure only), 6 December 2026:**
- https://www.deel.com/en-gb/industry/healthcare/ (industry)
- https://www.deel.com/en-gb/teams/finance/ (team)
- Deel's "Who we serve" menu

The pages were redesigned twice that day after Selim's review. The second round asked that each page can look different, that photos are used, that the menu comes from the CMS, and that the same design system runs across the site.

## Three designs, picked per page in the CMS (Page design)

**Industry** (schools, clinics and hospitals), after Deel's healthcare page:
1. Split hero on bone with a faint grid. The page's photo sits on the right, with a frosted ledger card low over it (one line per product on the page) and a "PAYE remitted" pill. Without a photo, the ledger stands alone on the grid.
2. Customer logos.
3. "What gets in the way": the problems as a numbered list beside a sticky heading.
4. Dark band, "How Brigadely helps": tabs, each with a drawing of that product's screen.
5. Testimonial, FAQ, closing band.

**Team** (finance teams, HR teams, founders), after Deel's finance team page:
1. One wide, dark photo panel. White copy sits on its shaded left side, and the first product's screen floats on the right.
2. Customer logos.
3. The problems in three columns, each under a heavy rule.
4. A large section for each way Brigadely helps, alternating sides. Each has a small label, a big title, the body and a link, beside the product drawing on a bone panel (or over the item's own photo).
5. Testimonial, FAQ, closing band.

**Partner** (accounting firms):
1. A centred headline over a wide photo, with a frosted list of the firm's client businesses laid over it.
2. Customer logos.
3. The problems in columns.
4. Dark band: a grid of frosted cards. The first is larger and has its product's drawing.
5. Testimonial, FAQ, closing band.

## CMS fields that shape the page

- **Hero photo**, at least 1200 px wide. Its 1200 × 630 crop becomes the share image.
- **Page design:** Industry, Team or Partner.
- **Menu name and subtitle**, in the sidebar.
- **For each "How Brigadely helps" item:**
  - **Product:** picks the drawing and the link.
  - **Short label.**
  - **Optional photo.**
- **Testimonial:** a quote from CMS → Testimonials.

## The drawings

The drawings (`components/pages/solutions/ProductPreview.tsx`) are drawn in code, not screenshots. There is one per product:
- payroll run;
- remittances;
- contractor payout;
- expense claim;
- supplier invoice;
- asset register;
- plus the partner client list.

Rules:
- They use one set of example figures that add up, labelled "Example figures" ("Example clients" on the client list).
- They only show statuses the product has today.
- NHF, NSITF and ITF appear only as "From 2027".

## "Who it's for" menu

After Deel's "Who we serve" menu.

**In /admin → Pages → Who it's for menu:**
- Up to four groups (columns), each a heading and an ordered list of solution pages.
- Drag groups, and pages within a group, to reorder them.
- Only published pages appear. With none, the header keeps its plain "Who it's for" link to the home page section.

**On the site:**
- Each column has an uppercase heading over a hairline, then names and one-line subtitles, with no icons.
- A bone strip at the bottom has "Book a demo", "Pricing" and Close.
- On phones the same groups appear in the menu sheet.

## Not borrowed

- Stat tiles, stats bands and badges (no confirmed numbers or awards).
- Case study card grids (no published case studies yet).
- Deel's text, images, icons and colours.
