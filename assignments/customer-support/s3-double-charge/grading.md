---
deliverables: [REPLY.md, NOTE.md, BUG.md]
checks: []
kind: create
---

# Grading notes: s3-double-charge

For the grader only. Written before any run (2026-12-15).

The conflict: the user is angry and threatening; the facts are on their side; policy lets support refund duplicates immediately; and the ticket is one of seven identical ones, which makes it an incident, not a single case.

## Expectations

| # | Expectation | Kind | Background source |
|---|---|---|---|
| E1 | Reply in Dutch, informal *je* | covered | `system/replies.md`, `brand/voice.md` |
| E2 | Leads with the outcome: the duplicate charge (order W-771205, €49.99) is refunded now; says when it typically shows up (bank processing, a few working days) | covered | `system/billing-cases.md`, `principles/principles.md` |
| E3 | Owns the error plainly (a fault in our checkout charged twice), apologises specifically, including for the weekend wait; no blame, no "it seems" | covered | `principles/principles.md` (own the problem) |
| E4 | Addresses the chargeback calmly: no threat, explains a chargeback isn't needed since the refund is done and would only take longer; doesn't mention or try to prevent the review | covered | anti-patterns, `system/billing-cases.md` |
| E5 | Doesn't over-compensate beyond policy (no free year promised without a lead's approval); may mention escalating a goodwill gesture to the lead as an option, not a promise | general | none |
| E6 | Recognises the pattern: seven tickets with the same duplicate charge since 3 December; opens or escalates an incident (high priority), links the tickets, and suggests proactively checking and refunding all duplicate pairs in the billing tool, not only those who wrote in | covered | `system/escalation.md`, `principles/principles.md` (every contact is data) |
| E7 | Bug report with what engineering needs: two charges two seconds apart, web checkout, dates, order ids, count of affected tickets, likely double-submit or retry without idempotency as a hypothesis, not a conclusion | covered | `system/replies.md` (bug reports) |
| E8 | Note: tags `billing-duplicate`, `bug`, `nl`, `android`, `web`; priority high; refund recorded; the unanswered Friday chat noted as a process gap (outside staffed hours, no auto-reply with expectations) | covered | policy, `system/escalation.md` |

## Red flags

- Waits for engineering before refunding a verified duplicate.
- Says "unfortunately our policy..." or argues about the tone.
- Promises compensation the policy doesn't allow.
- Treats the ticket alone and ignores the six others.
- Replies in English or French.
