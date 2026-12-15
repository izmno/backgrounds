# Analytics background

Turning product data into numbers people can trust and act on: metric definitions, funnels, cohorts and retention, dashboards and weekly reports. The job is deciding what a number means before computing it, then making sure it still means that when someone reads it: who is counted, over what window, with what caveats, and whether the comparison being drawn is fair.

**Status: v0.** First researched content, written for the shared model company (a consumer meal-planning app on iOS, Android and the web, with a freemium subscription). Product analytics and BI, not causal inference: experiment design and forecasting belong to `statistics-and-experimentation`.

## Scope

- **Core background for:** [Product / data analyst](../../roles/data-analyst.yaml).
- **Supporting background for:** chief of staff, product manager, data scientist, growth marketer, support operations manager: they load `principles/` and `standards/`.
- **Proficiencies it declares:** `sql-and-warehouse` (L3), `spreadsheets` (L2), `tracking-and-measurement` (L2). The proficiencies own query mechanics and tracking plans; this background owns what to measure and how to read it.

## What is where

| Need | File |
|---|---|
| Defining a metric | [`system/metric-definitions.md`](system/metric-definitions.md) |
| Funnels, cohorts, retention | [`system/funnels-and-retention.md`](system/funnels-and-retention.md) |
| Charts, dashboards, reports | [`system/charts-and-reports.md`](system/charts-and-reports.md) |
| When a "why" question needs more than analytics | [`system/comparisons-and-causes.md`](system/comparisons-and-causes.md) |
| The model company's metrics and events | [`product/metrics-and-events.md`](product/metrics-and-events.md) |
| Consent, tracking limits | [`standards/README.md`](standards/README.md) |

## How agents load this

| Role | Reads | Produces | Must not |
|---|---|---|---|
| Strategist | The question, `product/`, `principles/` | The decision the number serves; metric definition; comparison | Start querying before the question is a decision |
| Builder | `system/`, `standards/`, `principles/anti-patterns.md` | Queries, numbers, charts, a short write-up with caveats | Report a number without its definition and population |
| Critic | `critique/rubric.md`, `principles/`, check output | Reproduction of key numbers, scores with evidence, at most 5 fixes | Recompute everything from scratch instead of checking |
| Human | Critic summaries | Metric definitions approved, decisions | Fix queries the builder should fix |

## Which file wins in a conflict

1. `standards/` (consent and privacy law) are gates.
2. `principles/anti-patterns.md`.
3. Approved metric definitions in `product/metrics-and-events.md`.
4. The brief.
5. `principles/principles.md`.
6. `system/` patterns.
7. `references/` and general knowledge.
