# Internal linking report

Read from the live site (https://brigadely.com) on 6 December 2026: 6 published articles and 29 glossary terms. Article text was not edited (guardrail 5). Every change below is for Selim to make in /admin.

## Summary

| Check | Result |
| --- | --- |
| Articles with no link to a product page in their text | **6 of 6** |
| Articles with no link to a glossary term in their text | **6 of 6** |
| Glossary terms with no related guide ("Related posts" empty) | **29 of 29** |
| Glossary terms with no product callout | 2: `consolidated-relief-allowance` (deliberate: the CRA was abolished in 2026) and `nrs-vs-sirs` (it was mapped under the old slug; fixed in code, live after the next deploy) |

What the code now does without any CMS edits:
- **Articles:** after its introduction, each article gets a call to action linking to its topic's product page.
- **Product pages:** each lists related articles.
- **Glossary:** each term links to its product page.

Links inside the text, and related guides, still need the edits below.

## Articles: suggested pillar, product link and glossary links

Set the new **Pillar** field (sidebar), then add links in the text with the editor's link tool. It links to articles and glossary terms directly; product pages are added as a custom URL.

| Article | Pillar | Product page to link | Glossary terms to link |
| --- | --- | --- | --- |
| /blog/payroll-compliance-nigeria-2026 | Statutory compliance | /statutory-compliance | paye, contributory-pension, nhf, nsitf, itf, annual-paye-returns-form-h1, nrs-vs-sirs |
| /blog/how-to-automate-paye-pension-and-statutory-remittances-in-nigeria | Statutory compliance | /statutory-compliance | paye, contributory-pension, pfa-rsa-pin, lirs, fct-irs |
| /blog/the-true-cost-of-employing-someone-in-nigeria | Payroll | /payroll (and /pricing for the estimator) | contributory-pension, nsitf, itf, group-life-insurance, 13th-month-salary, basic-housing-transport-allowances |
| /blog/payroll-reconciliation-how-to-prove-every-naira-before-and-after-payday | Payroll | /payroll | gross-pay-vs-net-pay, audit-trail, off-cycle-payroll |
| /blog/three-way-match-how-to-stop-paying-invoices-you-shouldn-t | Payables | /vendor-payments | three-way-matching, withholding-tax, contractor-invoice-sow |
| /blog/5-signs-your-business-has-outgrown-manual-expense-tracking | Expenses | /expense-management | expense-reimbursement, audit-trail |

## Glossary terms: suggested related guides

Set **Related posts** in each term's sidebar. Glossary pages earn 99% of search impressions, so these links send that traffic on to the articles.

| Glossary terms | Related guides |
| --- | --- |
| paye, lirs, fct-irs, annual-paye-returns-form-h1, nrs-vs-sirs, tax-clearance-certificate | payroll-compliance-nigeria-2026, how-to-automate-paye-pension-and-statutory-remittances-in-nigeria |
| contributory-pension, pfa-rsa-pin, nhf, nsitf, itf, group-life-insurance | the-true-cost-of-employing-someone-in-nigeria, payroll-compliance-nigeria-2026 |
| gross-pay-vs-net-pay, 13th-month-salary, prorated-salary, basic-housing-transport-allowances, off-cycle-payroll, severance-pay | the-true-cost-of-employing-someone-in-nigeria, payroll-reconciliation-how-to-prove-every-naira-before-and-after-payday |
| expense-reimbursement, audit-trail | 5-signs-your-business-has-outgrown-manual-expense-tracking |
| three-way-matching, withholding-tax, contractor-invoice-sow | three-way-match-how-to-stop-paying-invoices-you-shouldn-t |
| operating-ledger-vs-accounting-software | payroll-reconciliation-how-to-prove-every-naira-before-and-after-payday |

**No good match yet (content gaps):** domiciliary-account, fx-spread, usdc-settlement, independent-contractor-vs-employee, fixed-asset-depreciation, consolidated-relief-allowance. Articles on these topics would give these terms related guides.

## Top glossary pages (Search Console, 7 Nov to 4 Dec) to do first

1. withholding-tax (9,183 impressions)
2. 13th-month-salary (5,189)
3. gross-pay-vs-net-pay (4,114)
4. domiciliary-account (3,370)
5. expense-reimbursement (2,453)
6. tax-clearance-certificate (1,992)
7. pfa-rsa-pin (1,872)
8. prorated-salary (1,861)
