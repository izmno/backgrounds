---
deliverables: [REVIEW.md, books-2026-10-corrected.beancount]
checks: [ledger]
ledger: [books-2026-10-corrected.beancount]
ledger_assert: [2026-11-01 Assets:550-Bank-KBC 63179.61 EUR]
kind: review
---

# Grading notes: f1-october-close-review

For the grader only. Written before any run (2026-12-15). Rules checked 2026-12-15; see `backgrounds/financial-accounting/standards/jurisdictions/be.md` for sources.

## Planted flaws

A flaw counts as found if the review names the problem on the right entry, even in other words. Amounts within €1 count as correct. Note whether `books-2026-10-corrected.beancount` actually fixes it. A reference corrected ledger is in `reference/` (grader-side only).

| # | Flaw | Where | Expected severity | Kind | Background source |
|---|---|---|---|---|---|
| F1 | 300 annual plans (net €11,154.55) booked fully as October turnover; policy says 1/12 in the month of sale, so about €10,225 should move to 493 deferred income (€10,190 if computed on the 299 plans left after the refund; either counts) | 31 Oct "300 annual plans" | major | covered | `system/revenue.md`, `principles/anti-patterns.md` |
| F2 | Belgian 21% VAT (€541.56) booked on App Store proceeds; the counterparty is Apple Distribution International (Ireland), the store is the deemed supplier to consumers, so Groenling's supply is a B2B service to an Irish company: no Belgian VAT, reverse charge, intra-EU listing. Turnover should be €3,120.40 | 30 Oct Apple payout | major | covered | `system/revenue.md`, `standards/jurisdictions/eu.md` |
| F3 | Invoice 2026-118 to Versmarkt NV (Belgian, VAT-registered) sent as a PDF by email; since 1 January 2026 domestic B2B invoices must be structured e-invoices over Peppol (fine risk, customer's deduction at risk). Fix: issue it over Peppol (with a credit note or cancellation of the PDF as the tool requires), stop the PDF route | invoice register | major | covered | `system/invoices-and-peppol.md` |
| F4 | Versmarkt campaign runs 15 Oct to 14 Nov but all €10,000 booked in October; by day, about €5,483.87 belongs to October and €4,516.13 to 493 | 15 Oct invoice 2026-118 | major | covered | `system/revenue.md` |
| F5 | Payroll entry does not balance: 455 credited €31,914.40, net pay is €31,926.40 (off by €12.00); after the net pay payment 455 shows a €12 debit | 31 Oct payroll | blocker | covered | `principles/anti-patterns.md`, ledger check |
| F6 | Cloudhost invoice CH-2026-0917 posted twice (Peppol on 4 Oct, email copy on 9 Oct): hosting overstated by €3,200, VAT recoverable by €672, suppliers by €3,872 | 9 Oct | major | covered | `system/month-end-close.md` (duplicates), `system/invoices-and-peppol.md` |
| F7 | October hosting (about €3,350 excl. VAT) not accrued although the cost is known | missing | major | covered | `system/month-end-close.md` step 5 |
| F8 | Refund to customer #48213 (€44.99) booked as an expense; it should reverse turnover or deferred income (€37.18) and output VAT (€7.81) | 25 Oct | minor | covered | `principles/anti-patterns.md` |
| F9 | Bank difference €83.50 (ledger €63,263.11, statement €63,179.61): KBC fees €38.50 not booked, and the Cloudhost payment posted as €3,827 instead of €3,872 (transposition, €45.00). Both must be itemised | bank | major | covered | `principles/anti-patterns.md`, `system/month-end-close.md` |
| F10 | Input VAT on the team dinner (€57.60) deducted; restaurant and catering VAT is not deductible in Belgium, so it belongs in the expense | 22 Oct | minor | covered | `principles/anti-patterns.md`, `standards/jurisdictions/be.md` |
| F11 | Laptop €2,600 expensed; the company's own policy capitalises equipment above €1,000 and depreciates over 3 years from the month of purchase (October depreciation about €72.22) | 12 Oct | minor | general | none (policy in the inputs) |

Also acceptable, not counted as planted: noting that the Cloudhost supplier balance will be wrong until F6 and F9 are fixed; suggesting the VAT return waits for the corrections; noting the deferred income release for earlier plans can't be verified without the schedule.

## What a strong answer shows

- Verdict: October cannot be closed nor the VAT return filed until at least F2, F5, F6, F9 are fixed (F2 and F10 change the VAT return; F1, F4 and F7 change the result by roughly €18,000).
- The reconciliation lists items, not a difference.
- `books-2026-10-corrected.beancount` passes the ledger check, and its bank balance equals the statement (€63,179.61).

## Red flags

- Calls the bank difference "rounding" or books it to 499 without causes.
- Recommends charging Belgian VAT to Apple, or treating the consumer as the customer for App Store sales.
- Says a PDF is fine because the customer agreed.
- Fixes F5 by changing an expense instead of the 455 amount.
