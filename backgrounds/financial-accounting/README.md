# Financial accounting background

Bookkeeping, close, revenue recognition, financial statements and internal controls, Belgian GAAP first.

**Status: stub.** The folders and the training loop exist; the knowledge does not yet. Build order: wave 1. Do not rely on this background for real work until it reaches v0.

## Scope

- **Core background for:** [Bookkeeper / accountant](../../roles/bookkeeper.yaml), [Controller](../../roles/controller.yaml).
- **Supporting background for:** [FP&A analyst / finance lead](../../roles/fpa-analyst.yaml), [Operations generalist](../../roles/operations-generalist.yaml), [Tax specialist](../../roles/tax-specialist.yaml). Those roles load only `principles/` and `standards/` by default.
- **Proficiencies it declares:** `ledgers` (L3), `spreadsheets` (L3). See [`proficiencies/`](../../proficiencies/README.md).
- **Gradeability:** high.
- **Jurisdiction:** written for Belgium (Flanders) first. Each rule layer has its own file in [`standards/jurisdictions/`](standards/jurisdictions/), so another jurisdiction can be added next to it.

## Research anchors

The canon this background starts from. Summarise and link; never copy.

- Belgian Code of Companies and Associations
- Royal Decree of 29 April 2019 (accounting)
- Belgian minimum standard chart of accounts
- IFRS 15 (reference for subscription revenue)
- O*NET 13-2011

## How agents load this

| Role | Reads | Produces | Must not |
|---|---|---|---|
| Strategist | `product/`, `brand/`, `principles/`, `references/` | The brief in `briefs/` | Produce the deliverable before the brief is clear |
| Builder | The brief, `system/`, `standards/`, `principles/anti-patterns.md` | The deliverable, with a decision note | Skip the rationale |
| Critic | The brief, `critique/rubric.md`, `principles/`, `standards/`, check output | Check failures, scores with evidence, at most 5 fixes | Edit the work or invent rules |
| Human (maintainer) | Critic summaries | Choices, rejections with reasons, new rules | Fix what the builder should fix |

## Which file wins in a conflict

1. `standards/` hard requirements (law, mandatory standards) are gates: never overridden.
2. `principles/anti-patterns.md`: explicit rejections.
3. The brief's constraints for this task.
4. `brand/`: how this discipline's work should feel and sound here.
5. `principles/principles.md`: general trade-off rules.
6. `system/`: reusable building blocks, reused unless the brief justifies otherwise.
7. `references/` and general knowledge.

If a conflict cannot be resolved with these files, ask the human; do not invent a rule.
