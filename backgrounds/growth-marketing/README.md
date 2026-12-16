# Growth marketing background

Paid acquisition, lifecycle and retention marketing, attribution under privacy limits, CAC, LTV and funnels.

**Status: stub.** The folders and the training loop exist; the knowledge does not yet. Build order: wave 3. Do not rely on this background for real work until it reaches v0.

## Scope

- **Core background for:** [Growth marketer / paid acquisition](../../roles/growth-marketer.yaml), [Lifecycle / CRM marketer](../../roles/lifecycle-marketer.yaml).
- **Supporting background for:** [Creative producer (video and UGC ads)](../../roles/creative-producer.yaml). Those roles load only `principles/` and `standards/` by default.
- **Proficiencies it declares:** `tracking-and-measurement` (L3), `email-and-messaging` (L3), `spreadsheets` (L2). See [`proficiencies/`](../../proficiencies/README.md).
- **Gradeability:** medium.

## Research anchors

The canon this background starts from. Summarise and link; never copy.

- O*NET 13-1161
- Apple ATT and AdAttributionKit
- Google Privacy Sandbox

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
