# Ledgers: competency map

What the [`ledgers`](../proficiencies/ledgers/README.md) proficiency must be able to do. Format and levels: see [README](README.md).

## Model company

Not needed: proficiency assignments are light on discipline. Background assignments whose deliverable is in this medium (`financial-accounting/f1`) also feed this map.

## Goals

- **G1. The ledger is valid:** it parses, balances and passes its own assertions.
- **G2. The ledger is true:** it agrees with external evidence, and every entry traces to a source.
- **G3. Others can trust and follow the work:** changes are explained and checks aren't gamed.

## Competencies

| # | Competency | Wt | Goals | What good looks like | Maps to |
|---|---|---|---|---|---|
| LG1 | Valid entries | 25 | G1 | Correct syntax; every transaction balances; accounts opened and named exactly as in the chart; right sign convention | Beancount language reference |
| LG2 | Reconciliation | 25 | G2 | Matches bank and other statements line by line; finds duplicates, transpositions and sign errors; asserts external balances | Bookkeeping practice; ISA 500 (evidence) |
| LG3 | Self-checking | 25 | G1, G3 | Runs the check, reads each message, fixes the cause, re-runs until clean; never edits a correct assertion or adds a plug | Proficiency level L2 |
| LG4 | Change trail | 15 | G3 | Lists every change with cause and evidence; corrects closed periods with dated entries | Bookkeeping practice |
| LG5 | Tool fluency | 10 | G1 | Knows each tool's quirks (assertion timing, ordering, currencies); moves between Beancount and hledger | Tool documentation |

## Levels

The proficiency levels in the [README](README.md#levels-for-proficiencies): produces, verifies, chooses, adapts, teaches.

| # | L1 Produces | L2 Verifies | L3 Chooses | L4 Adapts | L5 Teaches |
|---|---|---|---|---|---|
| LG1 | Writes entries that parse and balance | Catches its own syntax and naming errors with the check | Chooses account structure and tags for reporting | Works in an unfamiliar ledger syntax from docs | Writes the template others use |
| LG2 | Matches totals | Matches line by line and explains every difference | Chooses which balances to assert | Reconciles from a messy or unfamiliar export | Writes the reconciliation check |
| LG3 | Runs the check | Fixes causes until clean, visible in the transcript | Adds assertions that make future errors visible | Works around a tool limit without weakening a check | Adds a pitfall entry or check |
| LG4 | Lists changes | Gives cause and evidence for each | Chooses between editing a draft and a correcting entry | Corrects a closed, reported period | Sets the change-log convention |
| LG5 | Uses one tool | Knows its quirks | Picks the tool for the job | Learns a new tool from docs | Writes the adapter file |

## Coverage

| Assignment | Archetype | Competencies | Level | Split |
|---|---|---|---|---|
| [`l1-fix-broken-ledger`](../assignments/ledgers/l1-fix-broken-ledger/) | fix | LG1, LG2, LG3, LG4 | L2 | train |

Also fed by [`financial-accounting/f1-october-close-review`](../assignments/financial-accounting/f1-october-close-review/) (LG1, LG2). Gaps: LG5 and L4 have no assignment, and there is no validation assignment. Next: the same kind of fix in hledger syntax (LG5, L4, validation).
