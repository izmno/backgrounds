# Assignments: sql-and-warehouse

Test assignments for the [`sql-and-warehouse`](../../proficiencies/sql-and-warehouse/README.md) proficiency. Format and rules: [`assignments/README.md`](../README.md). Each assignment is tied to [`competencies/sql-and-warehouse.md`](../../competencies/sql-and-warehouse.md) by its `meta.yaml`. Data is synthetic, generated with a fixed seed so the answer is known exactly.

| Assignment | Archetype | Competencies | Level | Split |
|---|---|---|---|---|
| [`q1-revenue-fan-out`](q1-revenue-fan-out/) | fix | SQ1, SQ2, SQ3, SQ4 | L2 | train |

`q1` uses SQLite, which ships with Python in the eval image (DuckDB isn't installed). Its hard check compares `result.csv` with `reference/key.csv` using [`csv-key.mjs`](../../proficiencies/case-management/checks/csv-key.mjs). Run one training iteration with `node eval/loop.mjs sql-and-warehouse`. The analytics assignment `an2-onboarding-funnel` also exercises this medium.

No validation assignment yet: the next should be a cohort query with a window function (the Postgres adapter).
