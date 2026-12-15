# Competencies

What each background must be able to do, written down so assignments and grades can be tied to it. A background holds the knowledge; a competency map says which abilities that knowledge must produce, how to recognise each one in the work, and how much each one matters.

Competency maps live here, outside the backgrounds, for the same reason assignments do: an agent loaded with a background should learn the discipline, not the exam.

| File | Background |
|---|---|
| [`designer.md`](designer.md) | [`designer`](../backgrounds/designer/README.md) |
| [`software-architect.md`](software-architect.md) | [`software-architect`](../backgrounds/software-architect/README.md) |

## Shape of a map

Every map has the same parts:

1. **Model company.** The realistic setting the map is written for. Assignments use it as their scenario, so grades say something about real work rather than trivia.
2. **Goals.** Why someone hires this practitioner, in two or three outcomes. Every competency serves at least one goal.
3. **Competencies.** 10–15 areas, each with an id (`D1`, `A1`, ...), a weight (the weights of a map add up to 100), what good looks like, and the public frameworks it maps to.
4. **Levels.** Observable anchors per competency at five levels (below).
5. **Coverage.** Which assignments test which competencies, and the gaps still to fill.

## Levels

Levels describe judgement, not knowledge. They are cumulative: L3 includes L1 and L2.

| Level | Name | What a grader can see in the work |
|---|---|---|
| L1 | Applies | Uses the practice correctly when the brief points at it or a template exists. |
| L2 | Notices | Applies it unprompted, and spots when it is missing or broken in someone else's work. |
| L3 | Weighs | Two good options or rules conflict; picks one, says why, and names what it costs. |
| L4 | Adapts | The situation is outside the usual rules (agents as users, a topology nobody planned for); reasons from first principles and states the uncertainty. |
| L5 | Teaches | Sets the standard others follow: writes the guide, the check or the review that raises everyone's bar. |

Rough expectations, from SFIA 9 and the UK DDaT capability framework: a mid-level practitioner works at L2–L3, a senior at L3–L4 on the heavily weighted competencies, a lead or staff practitioner at L4–L5. A background aims at senior: **L3 everywhere and L4 on every competency with weight 9 or more.**

## Assignment metadata

Each assignment has a `meta.yaml` next to its `assignment.md` that ties it to this map:

```yaml
competencies: [D1, D7]   # primary first
level: L3                # the level a strong answer demonstrates
archetype: create        # review | create | conflict | push-back | ambiguity | iterate | fix | explain | novel | critique
split: train             # train | validation | test | retired
```

The eval tooling ignores `meta.yaml` for now; it is there so coverage can be counted and, later, so the training loop can pick assignments per competency.

## Changing a map

A map changes only with the maintainer's approval. Adding or removing a competency, or changing a weight, is a pull request with the reason. Level anchors may be sharpened when graders disagree about an assignment; record why in the pull request.
