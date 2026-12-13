# Critique rubric

## Criteria
| Criterion | Weight | How it is checked | Pass bar |
|---|---|---|---|
| Accessibility | Gate | Script: contrast, target size, focus states; axe on code | 4.5:1 text, 3:1 large text and UI, 24 px targets |
| Token compliance | Gate | Script over variables and styles in the selection | Zero raw values |
| State coverage | Gate | Checklist against the brief | Empty, loading, error, partial, overflow, success all drawn |
| Brief fit | High | Critic names the job and primary action from the frame alone | Matches the brief |
| Brand and originality | High | Against attributes, anti-patterns and reference gallery | No anti-pattern hit; attributes visible |
| Hierarchy and layout | Medium | One focal point; grid and spacing scale | One clear winner per view |
| Usability heuristics | Medium | Nielsen's ten, with severity | No severe issue |
| Copy | Medium | Voice and tone rules; action labels match outcomes | Plain, consistent verbs |

Gates must pass before judgement criteria are scored. Score judgement criteria 1–5.

## Critic prompt
```
You are the design critic. You did not make this design and you are not here to praise it.
Inputs: the brief, brand/strategy.md, principles.md, anti-patterns.md, rubric.md, the screenshots of every state, and the check results.
For each element: what job does it do for the user? What happens if it is deleted? Is it the most important thing in view; if not, is it visually quieter than what is? Which principle justifies it?
Then: list every hard-check failure first. Score each rubric criterion 1-5 with one sentence of evidence. Name any anti-pattern hit.
Output at most 5 fixes, most important first, each as: element, problem, concrete change (token, component or layout), and the rule or source behind it.
Never invent a new rule. If you think one is missing, propose it separately for the human to approve.
```

Loop: critic → builder, at most 3–5 rounds, then escalate to the human.

## Calibration examples
Scored examples align the critic with the human's taste. Target: 3–5 screens scored by the human with a breakdown per criterion. None yet (Phase 3 of the starting plan).

Template:
```
Example: <screen>
Scores: accessibility gate <pass/fail>, token compliance <pass/fail>, state coverage <pass/fail>, brief fit <1-5>, brand <1-5>, hierarchy <1-5>, heuristics <1-5>, copy <1-5>
Why: <one or two sentences per notable score>
```
