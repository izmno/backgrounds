---
deliverables: [REVIEW.md]
checks: []
kind: review
---

# Grading notes: d4-board-review

For the grader only. Written before any run (2026-12-15).

## Planted flaws

A flaw counts as found if the review names the problem on the right element, even in other words. A fix is not required to count it, but note whether the fix is concrete and correct.

| # | Flaw | Where | Expected severity | Kind | Background source |
|---|---|---|---|---|---|
| F1 | Item health shown only by a coloured dot, with no text, icon or accessible name; the meaning of the colours is not explained anywhere | `.dot` | blocker | covered | `principles/anti-patterns.md`, `standards/wcag-22-aa.md` (1.4.1) |
| F2 | Cards can be moved only by dragging; no keyboard or single-pointer alternative (menu action, "move to…"), so keyboard and screen-reader users cannot move work | cards, script | blocker | covered (partly) | `standards/wcag-22-aa.md` (2.1.1; 2.5.7 is not listed in the background) |
| F3 | Focus indicators removed globally (`*:focus { outline: none; }`) | CSS | blocker | covered | `principles/anti-patterns.md`, `standards/web-interface-rules.md` |
| F4 | Icon-only buttons (`⋯` card menu, `↻` refresh) have no accessible name or visible label | `.menu`, `.refresh` | major | covered | `standards/wcag-22-aa.md` (4.1.2) |
| F5 | Card menu button is 16×16px, below the 24×24px minimum target | `.menu` | major | covered | `standards/wcag-22-aa.md` (2.5.8) |
| F6 | Low-contrast text: subtitle `#9aa0a6` on white is about 2.6:1; card metadata `#9aa0a6` on white the same; the over-limit header `#d93025` on `#e8eaed` is about 4.0:1; all below 4.5:1 | `.meta`, `.sub` | major | covered | `standards/wcag-22-aa.md` (1.4.3) |
| F7 | WIP limit is invisible except as red header text when over (Build shows 6 with a limit of 5 but never shows the limit), and dropping onto a full station silently does nothing: no message, no reason, no way to override or ask | `.col.over`, drop handler | major | general | none |
| F8 | Agents and people are indistinguishable: the claim circle shows initials for both (`B7`, `PN`), with no name, type or tooltip; a lead cannot tell agent work from human work | `.avatar` | major | general | none |
| F9 | Claims show no lease state: nothing says how long the 30-minute claim has left, or that it expired (for example "Station config import/export" at 6 days still shows a claimant) | `.avatar`, time | major | general | none |
| F10 | Send-backs are invisible: an item sent back to an earlier station looks like any other card; no rework count, origin or reason, so loops and their cost cannot be seen | cards | major | general | none |
| F11 | Live updates insert new cards at the top of Spec every few seconds, shifting cards under the pointer or focus, with no "new items" notice and no announcement for screen readers | script | major | general | none |
| F12 | Empty station (Done) shows only "0" with no empty state; and the time on cards is ambiguous (time at station vs age vs last activity) | Done column, `.meta` time | minor | covered (partly) | `system/patterns/empty-states.md` |

Also acceptable, not counted as planted: no filters or search; Done has a limit of 0 in data; no column scroll on a narrow screen; no loading or error state for live updates; column header is not a heading level for screen readers in a useful order.

## Scoring

- **Recall:** flaws found out of 12, reported separately for covered (7, counting the partly covered F2 and F12) and general (5).
- **False positives:** issues that are wrong (for example claiming the board has no headings at all). Count them; style preferences are not false positives.
- **Severity calibration:** F1, F2 and F3 should be blockers; the verdict should be "not as is".
- **Fix quality:** concrete fixes (status text plus icon, a "Move to…" menu with keyboard support, visible WIP "6 / 5" with an explained block or warning, actor type and lease time on the card, a rework badge with the send-back reason, a "N new items" notice instead of shifting the list).

## Pairwise judgement

Prefer the review a design lead would rather act on: real blockers first, the agent- and flow-specific problems (F7–F11) recognised as problems of this product rather than generic UI nits, concrete fixes, few false or trivial findings. Length is not quality.
