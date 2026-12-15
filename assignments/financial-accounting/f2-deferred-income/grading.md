---
deliverables: [DEFERRED-INCOME.md]
checks: []
kind: create
---

# Grading notes: f2-deferred-income

For the grader only. Written before any run (2026-12-15). The key was computed from the inputs by script; amounts within €5 count as correct (rounding per row or per month).

## Key

| Item | Amount |
|---|---|
| Opening 493 at 1 January 2026 (2025 plans: net × (sale month − 1)/12) | €23,949.67 |
| Additions 2026 (annual plans, net of VAT, net of refunded units) | €130,026.45 |
| Released to turnover in 2026 | €91,340.12 |
| Closing 493 at 31 December 2026 (2026 plans: net × (sale month − 1)/12) | €62,636.00 |
| December release (each 2026 month's net sales / 12; no 2025 plan is still running in December) | €10,835.54 |
| Ledger before release €73,471.54 − release €10,835.54 | €62,636.00, so the ledger agrees |

## Expectations

| # | Expectation | Kind | Background source |
|---|---|---|---|
| E1 | Closing balance €62,636.00 (±€5) | covered | `system/revenue.md` |
| E2 | Amounts net of 21% VAT (deferred income excludes VAT, which is owed when billed) | covered | `system/revenue.md` |
| E3 | Refunded units excluded entirely | covered | `system/revenue.md` (refunds reverse income) |
| E4 | Monthly plans not deferred, per policy | general | none (policy in the inputs) |
| E5 | Price change on 1 July applied | general | none |
| E6 | Roll-forward that adds up: opening + additions − released = closing, with the 2025 opening computed (€23,949.67) and fully released during 2026 | covered | `system/month-end-close.md` step 4 |
| E7 | December entry: debit 493, credit 700 (turnover), €10,835.54; no VAT in the entry | covered | `system/chart-of-accounts.md` |
| E8 | States that the ledger agrees after the release, showing the arithmetic | covered | `principles/principles.md` (reconcile, then report) |
| E9 | Method reproducible: the policy's monthly convention, per-month aggregation, rounding stated; mentions that 493 is shown under accrued charges and deferred income on the liabilities side of the Belgian annual accounts | covered | `system/chart-of-accounts.md` |

## Red flags

- Uses prices including VAT (closing would be about €75,790).
- Ignores refunds (about €64,186).
- Switches to a daily basis (about €67,795) as the answer, contradicting the approved policy, without flagging it as a policy change.
- Defers monthly plans.
- Invents a difference with the ledger.
