# SQL and warehouse: competency map

What the [`sql-and-warehouse`](../proficiencies/sql-and-warehouse/README.md) proficiency must be able to do. Format and levels: see [README](README.md).

## Model company

Not needed: proficiency assignments are light on discipline. Background assignments whose deliverable is a query (`analytics/an2`) also feed this map.

## Goals

- **G1. The query returns the right number** for the definition it implements.
- **G2. Others can check and reuse it.**

## Competencies

| # | Competency | Wt | Goals | What good looks like | Maps to |
|---|---|---|---|---|---|
| SQ1 | Correct joins and grain | 30 | G1 | Knows each table's grain; no fan-out or chasm traps; `EXISTS` for existence filters | Kimball and Ross 2013 |
| SQ2 | Filters match the definition | 25 | G1 | Every clause of the definition in the query and nothing else; half-open dates; nulls handled | SQL standard; engine docs |
| SQ3 | Self-checking | 25 | G1, G2 | Runs the query; grain and edge checks; reconciles the total a second way | Proficiency level L2 |
| SQ4 | Readable, documented queries | 10 | G2 | Named CTEs, comments per business rule, checks kept with the query | Team style guides |
| SQ5 | Engine fluency | 10 | G1 | Knows dialect differences and quirks (dates, types, division) | Engine documentation |

## Levels

The proficiency levels in the [README](README.md#levels-for-proficiencies): produces, verifies, chooses, adapts, teaches.

| # | L1 Produces | L2 Verifies | L3 Chooses | L4 Adapts | L5 Teaches |
|---|---|---|---|---|---|
| SQ1 | Query runs | Checks row counts after joins | Picks join strategy for the grain | Untangles an unfamiliar schema | Writes the grain check |
| SQ2 | Filters as told | Checks edges and nulls | Translates an ambiguous definition and says how | Handles time zones and late data | Writes the definition template |
| SQ3 | Runs it | Grain, edge and reconciliation checks visible | Chooses which checks matter | Checks without a known answer | Adds a pitfall entry |
| SQ4 | Formats it | Comments each rule | Structures CTEs for review | Refactors a legacy query safely | Sets the style guide |
| SQ5 | Uses one engine | Knows its quirks | Picks the engine | Ports between dialects from docs | Writes the adapter |

## Coverage

| Assignment | Archetype | Competencies | Level | Split |
|---|---|---|---|---|
| [`q1-revenue-fan-out`](../assignments/sql-and-warehouse/q1-revenue-fan-out/) | fix | SQ1, SQ2, SQ3, SQ4 | L2 | train |

Also fed by [`analytics/an2-onboarding-funnel`](../assignments/analytics/an2-onboarding-funnel/) (SQ1, SQ2). Gaps: SQ5 and L4; no validation assignment. Next: a cohort query with window functions in another dialect (SQ5, L4, validation).
