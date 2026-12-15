# Assignments: ledgers

Test assignments for the [`ledgers`](../../proficiencies/ledgers/README.md) proficiency. Format and rules: [`assignments/README.md`](../README.md). Each assignment is tied to [`competencies/ledgers.md`](../../competencies/ledgers.md) by its `meta.yaml`. Proficiency assignments are light on discipline: the faults are mechanical, and a script grades most of the result.

| Assignment | Archetype | Competencies | Level | Split |
|---|---|---|---|---|
| [`l1-fix-broken-ledger`](l1-fix-broken-ledger/) | fix | LG1, LG2, LG3, LG4 | L2 | train |

`l1` has a reference solution and a hard check: the fixed ledger must pass `proficiencies/ledgers/checks/ledger-check.mjs` plus balance assertions the agent can't see (`ledger_assert:` in the grading notes). The financial-accounting assignment `f1` also produces a ledger and feeds this map. Run one training iteration with `node eval/loop.mjs ledgers`.

No validation assignment yet: the next one should be a ledger in hledger syntax (the adapter the agent hasn't trained on).
