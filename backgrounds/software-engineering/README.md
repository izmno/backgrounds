# Software engineering background

Construction, testing, maintenance and code review, with modules for mobile, web and backend.

**Status: stub.** The folders and the training loop exist; the knowledge does not yet. Build order: wave 2. Do not rely on this background for real work until it reaches v0.

## Scope

- **Core background for:** [Backend engineer](../../roles/backend-engineer.yaml), [Frontend / web engineer](../../roles/frontend-engineer.yaml), [Mobile engineer](../../roles/mobile-engineer.yaml).
- **Supporting background for:** [Data engineer](../../roles/data-engineer.yaml), [Engineering manager](../../roles/engineering-manager.yaml), [Machine learning / AI engineer](../../roles/ml-engineer.yaml), [QA / test engineer](../../roles/qa-engineer.yaml), [Software architect](../../roles/software-architect.yaml). Those roles load only `principles/` and `standards/` by default.
- **Proficiencies it declares:** `code-repositories` (L3), `app-packaging-and-stores` (L2), `web-rendering` (L2). See [`proficiencies/`](../../proficiencies/README.md).
- **Gradeability:** high.
- **Modules:** [`mobile`](modules/mobile/README.md), [`web`](modules/web/README.md), [`backend`](modules/backend/README.md). A module loads only when a task calls for it.

## Research anchors

The canon this background starts from. Summarise and link; never copy.

- SWEBOK v4 (construction
- testing
- maintenance
- configuration management)
- SFIA Programming/software development
- Apple Human Interface Guidelines
- Material Design
- Core Web Vitals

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
