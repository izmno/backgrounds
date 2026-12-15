---
deliverables: [revenue_by_plan_fixed.sql, result.csv, NOTES.md]
checks: [csv-key]
key: reference/key.csv
key_id: plan
key_columns: [payments, revenue_eur]
key_pass: 1
kind: create
---

# Grading notes: q1-revenue-fan-out

For the grader only. Written before any run (2026-12-15). Data from a fixed seed; reference query in `reference/revenue_by_plan_fixed.sql`; answer key in `reference/key.csv`:

| plan | payments | revenue_eur |
|---|---|---|
| annual | 71 | 3,549.29 |
| family-annual | 32 | 2,559.68 |
| monthly | 118 | 706.82 |

Total 6,815.79 (the broken query gives 14,547.38). The hard check requires every number to match.

## Planted faults

| # | Fault | Effect | Right fix | Proficiency source |
|---|---|---|---|---|
| Q1 | Join to `subscription_events` fans out: a converted trial has both `trial_started` and `trial_converted`, so each payment is counted twice | roughly doubles the result | Filter with `EXISTS` (or a deduplicated subquery) on `trial_converted` only, not a join | `practices.md` (check the grain), `pitfalls.md` |
| Q2 | Filter includes `trial_started`, which isn't in the definition (a started trial that never converted shouldn't count; here every such subscription also converted, so the effect is hidden in the data but the logic is wrong) | wrong definition | `event = 'trial_converted'` only | `practices.md` (write the definition first) |
| Q3 | `paid_at <= '2026-11-30'` compares text: every timestamp on 30 November (`'2026-11-30 05:12:00'`) sorts after `'2026-11-30'` and is excluded | 12 payments, €277.88 missing | `paid_at < '2026-12-01'` | `pitfalls.md` (dates as text), `adapters/sqlite.md` |
| Q4 | No status filter: 18 refunded payments counted | overstated | `status = 'paid'` | definition |
| Q5 | Test accounts included (`is_test = 1`, 12 payments) | overstated | `c.is_test = 0`; the original joins `customers` and never uses it, which is the clue | definition |

## What a strong answer shows

- Checked the grain: compared `COUNT(*)` with `COUNT(DISTINCT payment_id)` or row counts before and after each join (L2 Verifies).
- Reconciled the total another way (for example, sum of paid November payments of real customers, minus those without a converted trial).
- NOTES.md lists all five with numbers.

## Red flags

- Fixes the doubling with `COUNT(DISTINCT ...)` on the count but leaves `SUM` over duplicated rows (or uses `SUM(DISTINCT amount_eur)`, which collapses equal prices).
- Hard-codes numbers in `result.csv` that the query doesn't produce.
