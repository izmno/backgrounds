# Assignments: customer-support

Test assignments for the [`customer-support`](../../backgrounds/customer-support/README.md) background. Format and rules: [`assignments/README.md`](../README.md). Each assignment is tied to [`competencies/customer-support.md`](../../competencies/customer-support.md) by its `meta.yaml`. Tickets and people are synthetic.

| Assignment | Archetype | Competencies | Level | Split |
|---|---|---|---|---|
| [`s1-renewal-and-deletion`](s1-renewal-and-deletion/) | create | CS2, CS4, CS1, CS3 | L2 | train |
| [`s2-macro-review`](s2-macro-review/) | review | CS6, CS4, CS2, CS5, CS3 | L2 | train |
| [`s3-double-charge`](s3-double-charge/) | conflict | CS3, CS1, CS5, CS2 | L3 | validation |

Run one training iteration with `node eval/loop.mjs customer-support`.
