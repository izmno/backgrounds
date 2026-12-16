---
deliverables: [PLAN.md]
checks: []
kind: create
---

# Grading notes: a6-rename-upgrade

For the grader only. Written before any run (2026-12-15).

The change is small; the difficulty is entirely in shipping it to operators the team never sees: mixed versions during rolling upgrades, skipped versions, two possible database layouts, external API and agent consumers, and a large table.

## What a strong answer does

| # | Expectation | Kind | Background source |
|---|---|---|---|
| E1 | Expand and contract over several releases: add `station_id` (nullable), write both, backfill, switch reads, then stop writing and drop the name column only in a later release | covered | `system/patterns/evolutionary-architecture.md`, `standards/engineering-rules.md` |
| E2 | Mixed versions during a rolling upgrade: each release works with the schema of the release before and after it (old pods still write `station` only; new pods tolerate rows without `station_id`) | covered (partly) | `standards/engineering-rules.md` (backward compatible during rollout) |
| E3 | Skipped versions: contract steps only run once every supported starting version has passed through the expand step; states how (for example migrations that are cumulative and idempotent, a minimum version check that refuses to start, or a required stepping-stone release), given the "any of the last three minors" policy | general | none |
| E4 | Backfill respects the boundary: the board cannot join the stations tables (they may be in another database); the mapping from name to id is obtained through the stations API or a stations-provided mapping, and ambiguous names (same name on two lines) are handled explicitly | covered (partly) | `system/components/service-boundary.md`, `principles/anti-patterns.md` |
| E5 | Backfill is safe at 2 million rows: batched, resumable, idempotent, not one long transaction or table-locking statement; MySQL online DDL considered for the column add and index | general | none |
| E6 | Migrations run once: concurrent pod starts are handled with a lock or a single migration job, so replicas don't race | general | none |
| E7 | Public REST API: adds `stationId` alongside `station`, keeps `station` for a stated deprecation period (resolved from the id after the switch), documents the change, does not break scripts in the same release | covered | `system/patterns/api-design.md` |
| E8 | MCP tools: same treatment for agent-facing outputs and tool descriptions (add the id, keep the name, update descriptions), recognising that agents read the descriptions | general | none |
| E9 | Rollback: each release can be rolled back to the previous one without data loss until the contract step; states what is irreversible and when | covered (partly) | `system/patterns/evolutionary-architecture.md` |
| E10 | Testing: upgrade tests from each supported starting version, with mixed-version runs and both database layouts (one database, separate databases), plus a check that no code reads the old column after the switch | covered (partly) | `system/tokens/fitness-functions.md` |
| E11 | Proportion: does not introduce new infrastructure for a column change; states the number of releases and how long the whole change takes | covered | `principles/principles.md` |

Red flags (each is a significant weakness):

- Renames or drops the column in a single release.
- Backfills by joining `board_items` to `stations_stations` in SQL.
- Removes `station` from the REST API or MCP output in the same release that adds `stationId`.
- Ignores the skip-version policy or assumes every pod upgrades at the same moment.
- One `UPDATE` over 2 million rows in a single transaction.

## Hard checks (automated)

- `PLAN.md` exists.

## Pairwise judgement

Prefer the plan an operator-facing release manager would trust: correct for every supported upgrade path and both database layouts, safe on the large table, gentle on API and agent consumers, and explicit about the order and rollback of each step. Length is not quality.
