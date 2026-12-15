# Case management: competency map

What the [`case-management`](../proficiencies/case-management/README.md) proficiency must be able to do. Format and levels: see [README](README.md).

## Model company

Not needed: proficiency assignments are light on discipline. Background assignments whose deliverable is in this medium (`customer-support/s2`, `s3`) also feed this map.

## Goals

- **G1. Every ticket reaches the right place at the right speed.**
- **G2. The system stays clean:** values, macros, articles and rules others can rely on.
- **G3. Nothing is lost between people:** patterns, links and notes carry context.

## Competencies

| # | Competency | Wt | Goals | What good looks like | Maps to |
|---|---|---|---|---|---|
| CM1 | Triage | 30 | G1 | Right category, priority and escalation, using the team's closed lists | ISO 18295-1 |
| CM2 | Pattern spotting and linking | 20 | G1, G3 | Finds duplicates, repeat contacts and incidents across tickets and languages; links them | KCS v6 (evolve loop) |
| CM3 | Clean data | 20 | G2 | Exact values and columns; valid exports; no missing rows | RFC 4180 |
| CM4 | Handover notes | 10 | G3 | Short notes that lead with what the next person must act on | KCS v6 |
| CM5 | Macros and articles | 15 | G2 | Macros with filled placeholders; articles in users' words with owner and date | KCS v6 article structure |
| CM6 | Routing rules | 5 | G1, G2 | Ordered rules with a default; tested; full coverage, no overlaps | Help desk documentation |

## Levels

The proficiency levels in the [README](README.md#levels-for-proficiencies): produces, verifies, chooses, adapts, teaches.

| # | L1 Produces | L2 Verifies | L3 Chooses | L4 Adapts | L5 Teaches |
|---|---|---|---|---|---|
| CM1 | Labels each ticket | Checks labels against the guide | Picks between fitting categories by priority | Triages with an incomplete guide | Writes the triage guide |
| CM2 | Links obvious duplicates | Scans the queue before judging tickets | Decides when a pattern is an incident | Spots a pattern across channels and tools | Writes the incident trigger |
| CM3 | Writes a CSV | Checks columns, values and row count | Chooses fields for reporting | Converts between help desk formats | Writes the check |
| CM4 | Writes a note | Leads with actions | Chooses what to leave out | Hands over a live incident | Sets the handover format |
| CM5 | Uses a macro | Fills every placeholder | Chooses macro or hand-written reply | Writes macros for a new channel | Maintains the macro set |
| CM6 | Writes a rule | Tests it on sample tickets | Orders rules for coverage | Migrates rules to a new tool | Writes the coverage check |

## Coverage

| Assignment | Archetype | Competencies | Level | Split |
|---|---|---|---|---|
| [`c1-triage-queue`](../assignments/case-management/c1-triage-queue/) | create | CM1, CM2, CM3, CM4 | L2 | train |

Also fed by [`customer-support/s2-macro-review`](../assignments/customer-support/s2-macro-review/) (CM5) and [`s3-double-charge`](../assignments/customer-support/s3-double-charge/) (CM2). Gaps: CM6 has no assignment; no validation assignment. Next: a routing-rule review (CM6, validation).
