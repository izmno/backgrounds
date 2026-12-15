# SQL and warehouse proficiency

SQL against a data warehouse: how to work well in this medium and how to check your own output before handing it in.

**Status: v0.** Seeded from database documentation and well-known query pitfalls, with one graded assignment. The evidence gate was waived for wave 1 because `analytics` needs it; `data-engineering` and `statistics-and-experimentation` are the next users. Practices change only through graded findings.

- **Used by backgrounds:** `machine-learning-engineering`, `data-engineering`, `analytics`, `statistics-and-experimentation`, `trust-and-safety`.
- **Roles reached:** 10.
- **Adapters:** [SQLite](adapters/sqlite.md) (written, available in the eval image through Python); DuckDB, Postgres and dbt (planned).
- **Checks:** grain checks you run in SQL (below); results compared with a key by [`csv-key.mjs`](../case-management/checks/csv-key.mjs).

A proficiency never holds discipline judgement: the background says what to make and why; this says how to make it well in the medium and how to check it. In a conflict, the background wins on content and the proficiency wins on mechanics.

| File | What it holds |
|---|---|
| [`practices.md`](practices.md) | Craft rules for queries |
| [`pitfalls.md`](pitfalls.md) | Known failure modes, with fixes |
| [`adapters/`](adapters/) | One file per engine: dialect and quirks |
| [`checks/`](checks/) | Checks to run on your own queries |
| [`examples/`](examples/) | Small good and bad queries |
| [`log/`](log/) | Findings routed here and what changed |

## Before you hand in

1. Run the query. A query you haven't run is a guess.
2. Check the grain after every join: `COUNT(*)` against `COUNT(DISTINCT <key>)` of the table you're summing. If they differ, a join fans out.
3. Check date filters at the edges: the first and last day are included, nothing from the next period.
4. Reconcile the total a second way (a simpler query, a known figure).
5. Every filter in the definition appears in the query, and nothing else does.
