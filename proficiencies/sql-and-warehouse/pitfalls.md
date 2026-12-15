# Pitfalls

Known failure modes in this medium. Each entry: symptom, cause, fix, date, source finding. The first entries are seeded from documentation and the wave 1 assignments; later entries come from graded runs.

| Symptom | Cause | Fix | Date | Source |
|---|---|---|---|---|
| A total is about twice (or n times) what another source says | Join to a one-to-many table (events, line items) repeats each row | `EXISTS`, or aggregate the many side first; check `COUNT(*)` vs `COUNT(DISTINCT key)` | 2026-12-15 | Kimball; `q1` fault Q1 |
| "Fixed" doubling with `COUNT(DISTINCT id)` but revenue still double | `SUM` still runs over duplicated rows | Remove the fan-out; never `SUM(DISTINCT amount)` (it collapses equal amounts) | 2026-12-15 | `q1` red flag |
| The last day of the month is missing | `<= '2026-11-30'` on text or timestamp columns excludes times on that day | Half-open range: `< '2026-12-01'` | 2026-12-15 | SQLite docs; `q1` fault Q3 |
| A joined table is never used | A filter on it was forgotten (often test accounts or status) | Check every join has a reason; compare with the written definition | 2026-12-15 | `q1` fault Q5 |
| Funnel counts higher than users | Counting events, not distinct users | `COUNT(DISTINCT user_id)` at each step | 2026-12-15 | `analytics/an2` |
