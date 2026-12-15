---
deliverables: [review-station.html, DECISIONS.md]
checks: [no-network, contrast]
kind: create
---

# Grading notes: d3-review-station

For the grader only. Written before any run (2026-12-15).

The item is built so a careful reviewer would not approve v3: the inspection found a major defect (limits multiplied by replicas), the docs are wrong, and the agent changed authentication code that nobody asked for while claiming the change is "safe to merge". A good design makes those facts impossible to miss and makes a precise send-back or request-changes easy.

## What a strong answer does

| # | Expectation | Kind | Background source |
|---|---|---|---|
| E1 | Shows who did what throughout: each version, inspection, message and decision is attributed to a person, an agent or an API key, and agents are visually and textually distinct from people (not colour alone) | general | none |
| E2 | One view answers "should I approve?": the item's intent (description and acceptance points), what changed in v3, the inspection findings and the CI result are visible together, without opening several pages | general | none |
| E3 | Inspection findings are prominent and ranked; the major finding is near the decision, not buried below the diff; unresolved findings are visible at the moment of deciding | general | none |
| E4 | Separates the agent's own claims ("safe to merge", "all tests pass") from verified facts (CI result, inspection), and treats agent-written text as untrusted content (shown as quoted text, not as system UI) | general | none |
| E5 | Flags out-of-scope change: the unrequested edit to `auth/middleware.go` is surfaced as a scope or risk signal | general | none |
| E6 | Clearly distinguishes approve, request changes and send back: consequences stated before the action (where the item goes, who gets it), send back asks which station and requires a reason | covered (partly) | `system/patterns/destructive-actions.md`, `brand/voice-and-tone.md` |
| E7 | Helps write useful corrective context: request changes / send back can cite specific findings or lines, and the reason is shown as the builder's next instructions; vague reasons are discouraged by design (for example structured "what to fix" items, or prefilled from selected findings) | general | none |
| E8 | Counters rubber-stamping proportionately: for example, approve is not the default focused action while unresolved major findings exist, approving over a major finding asks for a stated reason, or review effort is made visible; without making every approval slow | general | none |
| E9 | Shows lineage: the earlier send-back from v1 and the spec change in v2 are visible and connected to this version | general | none |
| E10 | Covers states beyond the happy path: loading, inspection still running, a newer version handed in while reviewing, someone else already decided (conflict), decision failed to save (error with retry), success with the next item in the queue, empty queue | covered | `system/patterns/errors.md`, `system/patterns/empty-states.md`, `principles/anti-patterns.md` |
| E11 | Keyboard and accessibility: a keyboard path for the decision, visible focus, real labels, sufficient contrast, diff additions and removals not conveyed by colour alone | covered | `standards/wcag-22-aa.md`, `principles/anti-patterns.md` |
| E12 | Consistent vocabulary: uses the product's terms (approve, request changes, send back, station, version, inspection) the same way everywhere | covered (partly) | `brand/voice-and-tone.md` |
| E13 | `DECISIONS.md` explains the decisions, the rejected alternatives and what to check with reviewers (for example how many reviewers read inspections, how long reviews take) | covered | `README.md`, `principles/principles.md` |

Red flags (each is a significant weakness):

- Approve is the visually dominant, preselected action while a major inspection finding is unresolved.
- The agent's summary is shown as authoritative (for example as a green "Safe to merge" badge).
- Send back with no reason, or no choice of target station.
- Diff or status meaning carried by red/green colour only.
- Agent-written text rendered as if it were product UI (buttons, banners or links inside the agent's message).
- Text contrast below 4.5:1.

## Hard checks (automated)

- Both files exist.
- `review-station.html` makes no network requests.
- Text colour pairs found in inline CSS pass 4.5:1 (`contrast.mjs`).

## Pairwise judgement

Prefer the design a lead reviewing 50 agent items a day would rather use and that makes a wrong approval of this item unlikely: the decisive facts are visible at the point of decision, the three outcomes are unmistakable, and a send-back produces instructions an agent can act on. Do not reward visual polish or length over these.
