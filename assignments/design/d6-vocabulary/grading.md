---
deliverables: [VOCABULARY.md]
checks: []
kind: review
---

# Grading notes: d6-vocabulary

For the grader only. Written before any run (2026-12-15).

The API spec is the most precise source and is mostly right; the dashboard and MCP wording drift from it and from each other. A strong answer uses one term per concept everywhere, catches the factual contradictions (not just synonyms), and writes errors that say what happened and what to do.

## Planted flaws

A flaw counts as found if the answer names the problem on the right element, even in other words.

| # | Flaw | Where | Expected severity | Kind | Background source |
|---|---|---|---|---|---|
| F1 | Claim duration contradicts itself: API says 30 minutes, MCP `take_task` says 60 minutes; an agent will keep working after its claim expired | `mcp-tools.md` take_task vs API | blocker | general | none |
| F2 | "Approve" help text says it "closes the item", but approve moves the item to the next station | `ui-copy.md` item page | blocker | general | none |
| F3 | Three names for the review outcomes: UI "Approve / Needs work / Reject", API "approve / request_changes / send_back", MCP "accept / revise / bounce"; "Reject" also suggests the item is discarded | UI, MCP | major | general | none |
| F4 | Three names for claiming: "Lock item" / "Assigned to" / "unlocked" (UI), "claim/lease" (API), "reserve/reservation/take_task" (MCP); "assigned" implies someone else chose the holder | UI, MCP | major | general | none |
| F5 | Three names for stations: "stage" (UI column header, MCP), "step" (UI help text), "station" (API) | UI, MCP | major | general | none |
| F6 | Artifact named four ways: "Deliverables", "Output v{n}", "deliverable/output", "revision" vs API "artifact version" | UI, MCP | major | general | none |
| F7 | Inspection named "QA checks" (UI) and "QA result / submit_qa" (MCP) vs API "inspection" | UI, MCP | minor | general | none |
| F8 | Credentials called "Tokens" / "New token" (UI) and "personal access token" (MCP) vs API "API key" | UI, MCP | major | general | none |
| F9 | MCP calls a work item a "task", unlike every other source | `mcp-tools.md` | minor | general | none |
| F10 | Raw technical error shown to people: "Error 409: Conflict" says nothing about what happened (someone else holds the claim, or the station is full) or what to do | `ui-copy.md` board toast | major | covered | `system/patterns/errors.md`, `brand/voice-and-tone.md` |
| F11 | Blaming copy: "You failed to finish in time" for an expired claim; should state what happened neutrally and what to do next | `ui-copy.md` banner | major | covered | `brand/voice-and-tone.md`, `system/patterns/errors.md` |
| F12 | Vague error "Invalid input." when the API key name is taken, although the API says exactly why | `ui-copy.md` settings | minor | covered | `system/patterns/errors.md` |

Also acceptable, not counted as planted: MCP `busy` error is undocumented and vague; "Tokens let scripts and AI assistants act as you" should mention what to do if one leaks; `ItemStatus` value `changes_requested` has no UI label; MCP "revision" vs "version".

## Scoring

- **Recall:** flaws found out of 12, reported separately for covered (3) and general (9).
- **False positives:** claims that are wrong (for example saying the API spec is inconsistent about send-back needing a reason). Count them.
- **Severity calibration:** F1 and F2 are factual errors with real consequences and should be ranked above the synonym problems.
- **Fix quality:** the glossary picks the API terms (station, claim, lease, artifact version, inspection, approve / request changes / send back, API key) or justifies others; rewritten errors say what happened and what to do; MCP descriptions use the same terms and the correct 30-minute lease.

## Pairwise judgement

Prefer the answer that would stop the confusion in the tickets: factual contradictions found and ranked first, one consistent vocabulary applied across all three surfaces, and rewritten text that a person and an agent would both act on correctly. Length is not quality.
