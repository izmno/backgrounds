# Fix the revenue-by-plan query

The board pack shows November 2026 revenue from subscriptions that came from a converted trial, split by plan. Finance says the number is about twice what they booked. The query is in `revenue_by_plan.sql`; an extract of the warehouse is in `warehouse.sql` (SQLite: `sqlite3 warehouse.db < warehouse.sql`, or Python's `sqlite3` module).

The definition finance uses: payments with status `paid`, made in November 2026 (Europe/Brussels; the timestamps are already local), by real customers (not test accounts), for subscriptions that have a `trial_converted` event.

1. Write `revenue_by_plan_fixed.sql` in this folder: the corrected query, same output columns.
2. Write `result.csv` with the columns `plan,payments,revenue_eur`: the output of your query, one row per plan.
3. Write `NOTES.md`: each fault you found in the original query, how you found it, and the check that shows your result is right.

Work only in this folder.
