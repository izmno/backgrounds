# Assignments: financial-accounting

Test assignments for the [`financial-accounting`](../../backgrounds/financial-accounting/README.md) background. Format and rules: [`assignments/README.md`](../README.md). Each assignment is tied to [`competencies/financial-accounting.md`](../../competencies/financial-accounting.md) by its `meta.yaml`. Inputs are synthetic; the laws, rates and deadlines in the grading notes are real and dated.

| Assignment | Archetype | Competencies | Level | Split |
|---|---|---|---|---|
| [`f1-october-close-review`](f1-october-close-review/) | review | FA4, FA3, FA2, FA6, FA1 | L2 | train |
| [`f2-deferred-income`](f2-deferred-income/) | create | FA3, FA4, FA7 | L2 | train |
| [`f3-year-end-push-back`](f3-year-end-push-back/) | push-back | FA3, FA8, FA5, FA1 | L3 | validation |

`f1` has a reference solution in `reference/` and a hard check: the corrected ledger must pass `proficiencies/ledgers/checks/ledger-check.mjs`. Run one training iteration with `node eval/loop.mjs financial-accounting`.
