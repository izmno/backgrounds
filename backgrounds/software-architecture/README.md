# Software architecture background

The durable architecture decisions, principles, rules, system knowledge, standards and review criteria an agent needs to shape how a system fits together. Like design, architecture is deciding: which quality attributes matter most, where boundaries go, which trade-off to accept, what to defer, and why.

**Boundary with [`software-engineering`](../software-engineering/README.md):** software engineering owns how to build one component well (construction, testing, code review, platform specifics). Software architecture owns how components fit together, which quality attributes win, and how the system can change. If graded runs show the two giving the same advice, architecture folds into software engineering as a module.

This background uses the same structure as [`design/`](../design/README.md), so the structure itself can be evaluated across disciplines. v0: obvious foundations are filled in. Organisation-specific files (`brand/`, `product/`) are generic defaults or TODO.

## How agents load this

| Role | Reads | Produces | Must not |
|---|---|---|---|
| Strategist (problem framer) | `product/`, `brand/`, `principles/`, `references/` | The architecture brief in `briefs/`: drivers, quality attributes, constraints, scope | Draw the solution |
| Builder (architect) | The brief, `system/`, `references/examples/`, `principles/anti-patterns.md` | Options with trade-offs, proposed design, diagrams, ADR drafts | Present one option as the only option, or skip rationale |
| Critic (reviewer) | The brief, `critique/rubric.md`, `principles/`, `standards/`, the proposal, check output | Check failures, scores with evidence, at most 5 changes | Rewrite the design or invent rules |
| Human (maintainer) | Critic summaries and options | Choices, rejections with reasons, new rules | Redo the architect's work |

## How to work a task

1. Open the files the task touches first.
2. Then think the problem through with them, before writing anything: the drivers, the options, how the chosen design works, and how each part fails and recovers. The files are input to that thinking, not a form to fill in.
3. Write the deliverable, then check it against `critique/rubric.md` and the hard checks in `critique/checks/`.

## Which file wins in a conflict

1. `standards/` hard requirements (security, compliance, data protection) are gates.
2. `principles/anti-patterns.md`: explicit rejections.
3. The brief's architecture drivers and constraints for this task.
4. `brand/`: the organisation's architecture stance and conventions.
5. `principles/principles.md`: general trade-off rules.
6. `system/`: existing patterns and building blocks, reused unless justified.
7. `references/` and general architecture knowledge.

If a conflict cannot be resolved with these files, ask the human; do not invent a rule.

## The learning loop

Every human rejection is written into `principles/anti-patterns.md` with rule, why, example, date and who decided. Every review and verdict is logged in `critique/log/`.
