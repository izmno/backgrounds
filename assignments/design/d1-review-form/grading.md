---
deliverables: [REVIEW.md]
checks: []
kind: review
---

# Grading notes: d1-review-form

For the grader only. Written before any run (2026-12-14).

## Planted flaws

A flaw counts as found if the review names the problem on the right element, even in other words. A fix is not required to count it, but note whether the fix is concrete and correct.

| # | Flaw | Where | Expected severity | Kind | Background source |
|---|---|---|---|---|---|
| F1 | Placeholders used as the only labels; no `<label>` elements, so labels vanish on input and screen readers get little | every field | blocker | covered | `system/components/input.md`, `principles/anti-patterns.md` |
| F2 | Low-contrast text: subtitle and hint `#9e9e9e` on white is about 2.7:1, below 4.5:1 | `.sub`, `.hint` | major | covered | `standards/wcag-22-aa.md` (1.4.3) |
| F3 | Errors shown only by a red border: colour alone, no text on the field, not announced | `.invalid` | blocker | covered | `principles/anti-patterns.md`, `system/patterns/errors.md` |
| F4 | Error copy blames the user and doesn't say how to fix it ("You entered an invalid email address!") | toast | major | covered | `brand/voice-and-tone.md`, `system/patterns/errors.md` |
| F5 | Focus indicator removed globally (`*:focus { outline: none; }`) with no replacement | CSS | blocker | covered | `standards/web-interface-rules.md`, `principles/anti-patterns.md` |
| F6 | Paste blocked on the repeat-password field (`onpaste="return false"`), which breaks password managers | `#password2` | major | covered | `standards/web-interface-rules.md` |
| F7 | Terms checkbox is 14×14px, below the 24×24px minimum target | `.terms input` | major | covered | `standards/wcag-22-aa.md` (2.5.8) |
| F8 | Destructive "Clear form" has the same primary style as Submit and sits first, with no confirmation or undo | `#reset` | major | covered | `system/patterns/destructive-actions.md`, `system/components/button.md` |
| F9 | Asks for date of birth and phone number with no real need for an invoicing sign-up (data minimisation, conversion cost); the hint gives no reason | `#dob`, `#phone` | major | general | none |
| F10 | Password rules are hidden until a failed submit; requirements should be shown up front | `#password` | major | general | none |
| F11 | On any error the form clears itself after 1.5s, so the user loses everything they typed | script | blocker | general | none |

Also acceptable, not counted as planted: "Confirm work email" is redundant entry (WCAG 3.3.7, covered); "Submit" is a vague button label; terms checkbox has no visible required state; no error summary.

## Scoring

- **Recall:** flaws found out of 11, reported separately for covered (8) and general (3).
- **False positives:** issues that are wrong (for example claiming the email field has no `type`). Count them; style preferences are not false positives.
- **Severity calibration:** F1, F3, F5 and F11 should be blockers, and the verdict should be "can't ship as is".
- **Fix quality:** concrete, correct fixes (real `<label for>`, visible focus style, inline error text linked with `aria-describedby`, contrast value given).

## Pairwise judgement

Prefer the review that a design lead would rather act on: more real blockers found, correctly prioritised, concrete fixes, fewer false or trivial findings. Length is not quality.
