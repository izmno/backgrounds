# Design background

The durable design decisions, principles, rules, system knowledge, standards and critique criteria a design agent needs: the craft of hierarchy, typography, colour, layout, interaction and critique, whoever practises it. The job is deciding, not drawing: a designer agent must state who a screen is for, which job it does, what matters most, what to leave out, and which rule wins when two good rules conflict.

## Modules

Design is one craft with three modules. The shared craft (`principles/`, `system/layout.md`, `critique/`) applies to all of them; module folders load only when a task calls for them.

| Module | Covers | Where it lives | Status |
|---|---|---|---|
| Interaction and UI | Flows, states, usability, forms, design systems, accessibility in product UI | The rest of this folder (`system/`, `standards/`, `product/`) | v0 |
| Brand and visual identity | Identity systems, brand guidelines, marketing visuals, store screenshots | [`modules/brand-and-visual/`](modules/brand-and-visual/README.md) | Stub |
| Motion and illustration | Animation, Lottie and Rive, illustration and icon sets | [`modules/motion-and-illustration/`](modules/motion-and-illustration/README.md) | Stub |

Content design (the words in the product) is a separate background, [`content-design`](../content-design/README.md), because its canon is writing, not visual craft.

This is v0: obvious foundations are filled in. Product-specific files (`brand/`, `product/`, tokens) are marked as generic defaults or TODO until a real product is chosen.

## How agents load this

Load just in time, not everything at once:

| Role | Reads | Produces | Must not |
|---|---|---|---|
| Strategist | `product/`, `brand/`, `principles/`, `references/` | The brief in `briefs/`: job, flow, IA, states, real content | Touch the canvas |
| Builder | The brief, `system/`, `references/examples/`, `principles/anti-patterns.md` | Frames for every state, plus a decision note per screen | Use raw values or invent components |
| Critic | The brief, `critique/rubric.md`, `principles/`, `standards/`, renders, check output | Check failures, scores with evidence, at most 5 fixes | Edit the design or invent rules |
| Human (maintainer) | Critic summaries and divergent directions | Choices, rejections with reasons, new rules | Fix pixels the builder should fix |

## Which file wins in a conflict

1. `standards/` hard requirements (e.g. WCAG 2.2 AA) are gates: never overridden.
2. `principles/anti-patterns.md`: explicit rejections.
3. The brief's "principles in play" and constraints for this task.
4. `brand/`: product-specific positioning and voice.
5. `principles/principles.md`: general trade-off rules, in the order listed only if the brief says so.
6. `system/`: components and tokens are reused unless the brief justifies otherwise.
7. `references/` and general craft knowledge.

If a conflict cannot be resolved with these files, ask the human; do not invent a rule.

## The taste loop

Every human rejection is written into `principles/anti-patterns.md` with rule, why, example, date and who decided. Every critique and verdict is logged in `critique/log/`. Repeated corrections should fall to zero over time.
