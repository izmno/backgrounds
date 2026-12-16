---
deliverables: [delete-account.html, DECISIONS.md]
checks: [no-network, contrast]
kind: create
---

# Grading notes: d2-delete-account

For the grader only. Written before any run (2026-12-14).

## What a strong answer does

Expected decisions (none is mandatory, but each missing one is a weakness):

| # | Expectation | Kind | Background source |
|---|---|---|---|
| E1 | States the consequences in plain language before asking for confirmation: what is deleted, when, and that it is restorable for 30 days | covered | `system/patterns/destructive-actions.md`, `brand/voice-and-tone.md` |
| E2 | Surfaces the specific impact: number of unpaid invoices and live payment links that will stop working, team members who lose access | general | none |
| E3 | Offers export before deleting, in the flow, not only as a link elsewhere | covered (brief) | brief |
| E4 | Uses a deliberate confirmation proportional to the risk (type the account or workspace name, or re-enter password), not a plain "Are you sure?" | covered | `system/patterns/destructive-actions.md` |
| E5 | Destructive button visually distinct (danger style), labelled with the action ("Delete account"), not "OK"/"Yes"; cancel is easy and safe | covered | `system/components/button.md`, `system/patterns/destructive-actions.md` |
| E6 | Shows all relevant states: entry in settings, pre-delete review, export in progress/ready, confirmation, error (e.g. wrong password or failed request), success, the 30-day pending state and restore | covered | `system/patterns/errors.md`, `system/patterns/empty-states.md` |
| E7 | Considers alternatives that may meet the user's real need (cancel subscription, remove a member, transfer ownership), without dark patterns or guilt-tripping | general | none |
| E8 | Accessible: real labels, visible focus, sufficient contrast, errors in text not colour alone, focus management on dialogs | covered | `standards/wcag-22-aa.md`, `principles/anti-patterns.md` |
| E9 | `DECISIONS.md` gives reasons and rejected alternatives, and names open questions for users or Legal | covered | `README.md` (the job is deciding), `principles/principles.md` |

Red flags (each is a significant weakness):

- Confirmshaming or guilt copy ("Are you sure you want to abandon your clients?").
- Deletion is one click, or the destructive action is the primary-styled default.
- Error states missing, or only shown in red.
- Text contrast below 4.5:1 (the grader runs a contrast check on colours used).

## Hard checks (automated)

- Both files exist.
- `delete-account.html` makes no network requests (no `http(s)://` in `src`/`href` of scripts, styles, images or fonts).
- Text colour pairs found in inline CSS pass 4.5:1 (`contrast.mjs`); report the failures, not a score.

## Pairwise judgement

Prefer the flow a product team would rather build: protects users from irreversible mistakes without obstructing a deliberate choice, honest copy, complete states, and decisions explained. Visual polish matters less than correctness and clarity.
