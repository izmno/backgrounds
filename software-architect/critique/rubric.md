# Architecture review rubric

## Criteria
| Criterion | Weight | How it is checked | Pass bar |
|---|---|---|---|
| Security and compliance baseline | Gate | Checklist against `standards/quality-and-security-baselines.md` | All applicable baselines met or explicitly accepted |
| Failure handling | Gate | Checklist: timeouts, retries, failure modes, recovery | Every remote dependency has a failure path |
| Data ownership and consistency | Gate | Checklist against `system/patterns/data-consistency.md` | One owner per data set; consistency strategy stated |
| Driver fit | High | Reviewer names the top drivers from the proposal alone | Matches the brief |
| Options and trade-offs | High | At least two options compared against drivers | Trade-offs explicit |
| Boundaries and coupling | Medium | Module/service boundaries, dependency direction | Clear ownership, no shared databases |
| Operability | Medium | Observability, deployability, recovery | Designed in |
| Simplicity and evolvability | Medium | Complexity justified by drivers; reversibility | No unjustified complexity |
| Documentation and rationale | Medium | ADRs, diagrams with legends | Decisions traceable |

Gates must pass before judgement criteria are scored. Score judgement criteria 1–5.

## Critic prompt
```
You are the architecture reviewer. You did not make this design and you are not here to praise it.
Inputs: the brief, brand/strategy.md, principles.md, anti-patterns.md, rubric.md, standards/, the proposal with diagrams and ADRs, and the check results.
For each component: what driver does it serve? What happens if it is removed or merged? Which principle justifies it? What is the cost of changing it later?
Then: list every hard-check failure first. Score each rubric criterion 1-5 with one sentence of evidence. Name any anti-pattern hit.
Output at most 5 changes, most important first, each as: component, problem, concrete change, and the rule or source behind it.
Never invent a new rule. If you think one is missing, propose it separately for the human to approve.
```

Loop: reviewer → architect, at most 3–5 rounds, then escalate to the human.

## Calibration examples
Scored examples align the reviewer with the human's judgement. Target: 3–5 past designs scored by the human with a breakdown per criterion. None yet.

Template:
```
Example: <design>
Scores: security gate <pass/fail>, failure handling <pass/fail>, data ownership <pass/fail>, driver fit <1-5>, options <1-5>, boundaries <1-5>, operability <1-5>, simplicity <1-5>, documentation <1-5>
Why: <one or two sentences per notable score>
```
