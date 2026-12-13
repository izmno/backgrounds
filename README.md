# backgrounds

Knowledge and decision-making skills for agents. Each folder is one **background**: the durable decisions, principles, rules, system knowledge, standards and critique criteria an agent needs to do a discipline well, instead of falling back on generic defaults.

Owner: izmno. Private.

## Backgrounds

| Folder | Background | Status |
|---|---|---|
| [`designer/`](designer/README.md) | All-round designer: brand, intent, UX, UI, systems, accessibility | v0, obvious foundations filled in |
| [`software-architect/`](software-architect/README.md) | Software architect: boundaries, trade-offs, data, reliability, security, evolution | v0, obvious foundations filled in |

## Structure

Every background uses the same structure, proposed by Cornelius for a designer agent (the "design brain"), generalised so it fits any discipline:

```
<background>/
  README.md                 how agents load this; roles; which file wins in a conflict
  brand/                    what this discipline's work should feel and sound like: positioning, voice, expression
  principles/
    principles.md           4-6 trade-off principles ("X over Y") with one worked decision each
    anti-patterns.md        "never do this" rules: rule, why, example, date, who decided (rejections land here)
  system/                   the fixed, reusable decisions and building blocks of the discipline
  references/               annotated examples: what to take from each, and what not
  product/                  who the work is for, their jobs, the domain model and vocabulary
  standards/                external standards and platform rules followed or deliberately broken
  briefs/                   per-task intent brief (template)
  critique/
    rubric.md               criteria, weights, pass bars, calibration examples
    checks/                 automatable hard checks
    log/                    every critique, the fix, and the human verdict (taste data)
```

Core ideas behind the structure:

1. **The job is deciding, not producing.** Write down the decisions; outputs without rationale can only be liked or disliked, not reviewed.
2. **Separate durable truth from the per-task brief.** Durable files change rarely and load on demand; the brief changes per task.
3. **Split roles.** Strategist (frames), builder (produces), critic (judges in a separate context), human (chooses and rejects with reasons).
4. **The critic measures, then judges, then asks.** Hard checks first, rubric and anti-patterns second, escalation to the human after a few rounds.
5. **Every rejection becomes a rule** in `principles/anti-patterns.md`, with its reason.
