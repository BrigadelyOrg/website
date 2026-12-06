# Checkpoint G: internal linking and glossary

Date: 6 December 2026 · **Not committed** · Design note: `design-notes/glossary-entry.md` · Report: `internal-linking-report.md`

## Built

| Brief item | Built |
| --- | --- |
| G1 Glossary fields | New optional fields: **Why it matters in Nigeria** (a box under the definition), **Example** (a box after the content), **Common mistake** (a callout) and **Related product page** (overrides the standard product callout). Each is shown only when filled. The short definition's help text now asks for 40 words or fewer; it isn't enforced, because existing definitions are longer and enforcing it would block saves. "Related terms" and "Related posts" (related guides) already existed. |
| Calculator card | PAYE-related terms (`content/glossaryTools.ts`) show a card for the PAYE or employee cost calculator mid-entry, but only once that calculator is switched on and reviewed. |
| G2 Pillars | A **Pillar** field on articles: financial operations, payroll, statutory, payables, expenses, contractors and cross-border, assets, multi-organisation, receivables (education only). When set, it chooses the **three related articles** (same pillar, otherwise the same category, as before) and the **product page** in the call to action after the introduction. Receivables, multi-organisation and financial operations have no product page, so they get the educational CTA. Product pages' "Related guides" also use the pillar. |
| G3 Breadcrumbs | Articles already had them (visible and JSON-LD). Glossary terms now start their visible trail at **Home**, matching their JSON-LD. Solution, comparison and tool pages have them (Phases E and F). |
| G4 Report | `internal-linking-report.md`, from the live site: 6 of 6 articles have no product link or glossary link in their text, and 29 of 29 terms have no related guide. It suggests a pillar, product link and glossary terms for each article, and related guides for each term. |

## Database migration

`20261206_041833_linking_fields`, additive:
- `posts.pillar`
- `glossary.why_it_matters`, `example`, `common_mistake`, `related_product`

Up, down and up were tested locally.

## For Selim

Work through `internal-linking-report.md` in /admin:
1. Set each article's pillar.
2. Add the suggested links in article text.
3. Fill "Related posts" on the glossary terms, starting with the top eight by impressions.
