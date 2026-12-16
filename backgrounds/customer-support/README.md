# Customer support background

Resolving issues, de-escalation, policy application, feedback loops and support operations.

**Status: stub.** The folders and the training loop exist; the knowledge does not yet. Build order: wave 1. Do not rely on this background for real work until it reaches v0.

## Scope

- **Core background for:** [Support operations and knowledge base manager](../../roles/support-operations-manager.yaml), [Customer support specialist](../../roles/support-specialist.yaml).
- **Supporting background for:** none. Those roles load only `principles/` and `standards/` by default.
- **Proficiencies it declares:** `case-management` (L3), `documents-and-slides` (L2). See [`proficiencies/`](../../proficiencies/README.md).
- **Gradeability:** high.
- **Jurisdiction:** written for Belgium (Flanders) first. Each rule layer has its own file in [`standards/jurisdictions/`](standards/jurisdictions/), so another jurisdiction can be added next to it.

## Research anchors

The canon this background starts from. Summarise and link; never copy.

- COPC standard
- O*NET 43-4051
- SFIA Customer service support
- Knowledge-Centered Service (KCS)
- ISO 10002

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
