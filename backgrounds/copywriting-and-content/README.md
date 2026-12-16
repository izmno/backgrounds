# Copywriting and content background

Persuasive and editorial writing, briefs, voice and claims substantiation.

**Status: stub.** The folders and the training loop exist; the knowledge does not yet. Build order: wave 4. Do not rely on this background for real work until it reaches v0.

## Scope

- **Core background for:** [Content marketer / copywriter](../../roles/content-marketer.yaml).
- **Supporting background for:** [App store optimization and SEO specialist](../../roles/aso-seo-specialist.yaml), [Social media and community manager](../../roles/community-manager.yaml), [Lifecycle / CRM marketer](../../roles/lifecycle-marketer.yaml), [PR and communications manager](../../roles/pr-manager.yaml), [Product marketing manager](../../roles/product-marketing-manager.yaml). Those roles load only `principles/` and `standards/` by default.
- **Proficiencies it declares:** `documents-and-slides` (L3), `email-and-messaging` (L2), `research-and-citation` (L2). See [`proficiencies/`](../../proficiencies/README.md).
- **Gradeability:** medium.

## Research anchors

The canon this background starts from. Summarise and link; never copy.

- O*NET 27-3043
- ICC Advertising and Marketing Communications Code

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
