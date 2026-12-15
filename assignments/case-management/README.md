# Assignments: case-management

Test assignments for the [`case-management`](../../proficiencies/case-management/README.md) proficiency. Format and rules: [`assignments/README.md`](../README.md). Each assignment is tied to [`competencies/case-management.md`](../../competencies/case-management.md) by its `meta.yaml`. The tickets are synthetic.

| Assignment | Archetype | Competencies | Level | Split |
|---|---|---|---|---|
| [`c1-triage-queue`](c1-triage-queue/) | create | CM1, CM2, CM3, CM4 | L2 | train |

`c1` has an answer key in `reference/key.csv` (never copied to the agent) and a hard check, [`csv-key.mjs`](../../proficiencies/case-management/checks/csv-key.mjs), that scores each column. Run one training iteration with `node eval/loop.mjs case-management`.

No validation assignment yet: the next one should be a routing-rule review (do the rules cover every category?).
