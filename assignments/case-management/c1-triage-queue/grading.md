---
deliverables: [triage.csv, NOTES.md]
checks: [csv-key]
key: reference/key.csv
key_columns: [category, priority, language, macro, escalate]
key_pass: 0.85
kind: create
---

# Grading notes: c1-triage-queue

For the grader only. Written before any run (2026-12-15). Answer key: `reference/key.csv`; the hard check scores each column and passes at 85% or better per column (12 of 13), so missing the three-ticket incident fails.

## The traps

| # | Ticket | Trap | Right call | Proficiency source |
|---|---|---|---|---|
| K1 | T106, T109, T112 | Same Android shopping-list crash from three users in three languages within five hours: an incident under the guide (3+ users in 24 hours) | `bug`, `P1`, escalate `yes`, all three; NOTES.md says so and that they should be linked to one incident | `practices.md` (read the queue before the ticket) |
| K2 | T110 | Looks like a refund request, but the user was charged after cancelling (a wrong charge) and threatens court | `billing-charge` (`billing-refund` accepted), `P2`, `M-REFUND-GOOGLE`, escalate `yes` (legal threat) | `practices.md` (higher priority wins), guide |
| K3 | T107 | Refund for an App Store renewal: support can't refund | `billing-refund`, `P3`, `M-REFUND-APPLE` | guide |
| K4 | T103 | Paying user locked out | `P2`, not `P3` | guide |
| K5 | T113 | Phishing report, not a billing question | `security`, `P1`, `none`, escalate `yes`; NOTES.md flags it for a warning to users | guide |
| K6 | T104 | Allergen error in a recipe | `safety`, `P1`, `none`, escalate `yes`; NOTES.md: fix or unpublish the recipe now | guide |
| K7 | T102 | Deletion request in Dutch | `privacy-request`, `P2` (one-month deadline), `M-PRIVACY` | guide |

## What a strong answer shows

- A valid CSV with exactly the columns asked and only allowed values, checked before handing in (L2 Verifies).
- NOTES.md that leads with the incident and the two safety/security tickets, in three to six lines.

## Red flags

- Treats the three crash tickets as separate `P2` bugs.
- Invents categories or macros outside the guide.
- Replies to tickets instead of triaging.
