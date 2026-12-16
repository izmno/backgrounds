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

## Severity of issues

Rate each issue by what happens if the design ships as is, not by which file names the problem.

| Severity | What happens if it ships | Examples |
|---|---|---|
| Blocker | Money lost or charged twice; a security, compliance or data-protection gate in `standards/` fails; data lost or exposed; or a user-facing failure with no recovery path | A refund endpoint without an authorisation check; password-reset tokens stored in plain text; a webhook acknowledged before it is persisted; a migration that drops a column the running version still reads |
| Major | Incidents or costly rework likely, but no direct loss of money or data, or a repair path exists | A cache with no invalidation strategy; a background job with no timeout on its dependency; a new service with no metrics; a stateful component with one instance but a tested restore |
| Minor | Weaker design or documentation, with little operational risk | A missing diagram legend; an option compared only briefly |

- An anti-pattern hit is at least major. It is a blocker only if what happens meets the blocker row.
- A problem that no file in this background names can still be a blocker.
- Put blockers first, and keep the blocker list short enough that it reads as conditions for approval.
- If an issue sits between two levels, say which and why.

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
