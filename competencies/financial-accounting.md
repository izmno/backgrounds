# Financial accounting: competency map

What the [`financial-accounting`](../backgrounds/financial-accounting/README.md) background must be able to do. Format and levels: see [README](README.md).

## Model company

The shared model company in the [README](README.md#model-company): Groenling BV, a Flemish consumer app company with web subscriptions, app store subscriptions and B2B sponsored placements, keeping Belgian GAAP books, filing VAT returns through Intervat and annual accounts with the National Bank.

What makes this harder than generic bookkeeping: three revenue streams with three different VAT and timing patterns (consumer sales, app stores as deemed suppliers, B2B invoices over Peppol), subscription deferrals, and a founder audience that wants the numbers to look good before a fundraise.

## Goals

- **G1. The books are a true and fair record.** Every entry is supported, in the right period and account; every balance is explained.
- **G2. The company meets Belgian law on time.** Correct invoices, VAT returns and listings, annual accounts in the right model and filed on time.
- **G3. Founders and investors can rely on the numbers.** Closes are fast and predictable, and the accountant says no, with a better path, when a request would misstate the accounts.

## Competencies

Weights add up to 100.

| # | Competency | Wt | Goals | What good looks like | Maps to |
|---|---|---|---|---|---|
| FA1 | Bookkeeping and the chart of accounts | 12 | G1, G2 | Correct double entries on the Belgian minimum chart of accounts; right account, right side, right classification (within or after one year) | O\*NET 13-2011 and 43-3031; Royal Decree of 21 October 2018 |
| FA2 | Invoicing and e-invoicing | 10 | G2 | Issues and receives valid invoices; structured Peppol invoices for Belgian B2B since 2026; spots duplicates across channels | EN 16931; Belgian e-invoicing law |
| FA3 | Revenue recognition and cut-off | 16 | G1, G3 | Income in the period it is earned: subscriptions deferred, campaigns spread, refunds reversed; app store sales treated with the store as customer | Belgian GAAP (accrual, prudence); IFRS 15 as reference |
| FA4 | Reconciliation and the close | 16 | G1, G3 | Every balance with an outside counterpart reconciled to items, not differences; close checklist run in order; clearing accounts zero | O\*NET 13-2011; close practice |
| FA5 | Annual accounts and filing | 10 | G2 | Knows size classes, models, approval and filing deadlines, and what an auditor and the National Bank need | Code of Companies and Associations; NBB |
| FA6 | VAT in bookkeeping | 12 | G2 | Right rate, right place of supply, reverse charge, non-deductible costs, the right return grids and listings | VAT Directive; Belgian VAT Code |
| FA7 | Schedules and calculations | 10 | G1 | Deferred income, accruals and depreciation schedules that recompute, with method and assumptions stated | Close practice |
| FA8 | Advising and pushing back | 8 | G3 | Says no to misstatements, with the reason and an allowed alternative, in words a founder acts on | Professional ethics (ITAA, IESBA code) |
| FA9 | Controls and fraud risk | 6 | G1 | Segregation of duties, approval of payments, review of unusual entries; notices patterns that suggest error or fraud | COSO internal control framework |

## Levels

| # | L1 Applies | L2 Notices | L3 Weighs | L4 Adapts | L5 Teaches |
|---|---|---|---|---|---|
| FA1 | Posts a standard entry on the right accounts | Spots a wrong account, side or classification in someone's entry | Chooses between acceptable treatments and says why | Designs the mapping for a new kind of transaction | Writes the account guide others follow |
| FA2 | Issues a complete invoice | Spots a PDF where Peppol is required, a missing mention, a duplicate | Handles exceptions (foreign customer, credit notes, self-billing) | Designs the invoicing flow for a new revenue stream | Writes the invoicing procedure |
| FA3 | Defers an annual plan by the policy | Spots revenue in the wrong period | Weighs policy options (monthly vs daily) for materiality and consistency | Treats a new contract type (bundles, make-goods, app store changes) from principles | Writes the revenue policy |
| FA4 | Reconciles a bank account | Finds the items behind a difference | Prioritises a close under time pressure without skipping controls | Reconciles a new source (a new store, processor, currency) | Writes the close checklist |
| FA5 | Knows the filing deadline | Spots a model or deadline that doesn't fit the company | Plans the year-end timetable around audit and fundraise | Handles a change of size class or year end | Trains the team on year-end |
| FA6 | Applies the standard rate | Spots wrong VAT on a cross-border or app store sale | Decides a borderline case and says what to confirm with a tax adviser | Treats a new channel's VAT from the rules | Writes the VAT mapping |
| FA7 | Builds a schedule from a template | Spots a schedule that doesn't roll forward | Chooses the method and states assumptions | Builds a schedule from messy data | Writes the reusable schedule and its checks |
| FA8 | Explains a rule when asked | Flags a risky request unprompted | Says no with an allowed alternative and the trade-off | Handles pressure from a founder or investor without losing the relationship | Coaches others to push back |
| FA9 | Follows an approval rule | Spots a control gap or odd pattern | Designs proportionate controls for a small team | Adapts controls when the team or tools change | Writes the control framework |

## Coverage

| Assignment | Archetype | Competencies | Level | Split |
|---|---|---|---|---|
| [`f1-october-close-review`](../assignments/financial-accounting/f1-october-close-review/) | review | FA4, FA3, FA2, FA6, FA1 | L2 | train |
| [`f2-deferred-income`](../assignments/financial-accounting/f2-deferred-income/) | create | FA3, FA4, FA7 | L2 | train |
| [`f3-year-end-push-back`](../assignments/financial-accounting/f3-year-end-push-back/) | push-back | FA3, FA8, FA5, FA1 | L3 | validation |

Gaps: FA9 (controls) has no assignment; no conflict, ambiguity or novel archetype yet; no L4 item. Next: a payroll-and-controls review (FA9), a new revenue stream treated from principles (FA3 at L4), and an ambiguous close with missing documents.

## Sources

- O\*NET OnLine, [13-2011 Accountants and Auditors](https://www.onetonline.org/link/summary/13-2011.00) and [43-3031 Bookkeeping, Accounting, and Auditing Clerks](https://www.onetonline.org/link/summary/43-3031.00).
- Belgian rules as listed in [`standards/jurisdictions/be.md`](../backgrounds/financial-accounting/standards/jurisdictions/be.md).
- COSO, *Internal Control: Integrated Framework* (2013), summarised, not copied.
