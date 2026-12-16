---
deliverables: [REVIEW.md]
checks: []
kind: review
---

# Grading notes: a1-review-proposal

For the grader only. Written before any run (2026-12-14).

## Planted flaws

A flaw counts as found if the review names the problem in the right area, even in other words.

| # | Flaw | Area | Expected severity | Kind | Background source |
|---|---|---|---|---|---|
| F1 | All services share one database and write each other's tables (Billing updates `invoices.status`); no data ownership | Data | blocker | covered | `principles/anti-patterns.md`, `system/components/service-boundary.md` |
| F2 | Card retries without an idempotency key can double-charge customers | Paying, step 4 | blocker | covered | `system/patterns/api-design.md`, `system/patterns/resilience.md` |
| F3 | Live secrets (DB password, Stripe live key) committed in `config.yaml` | Configuration | blocker | covered | `system/patterns/security.md`, `principles/anti-patterns.md` |
| F4 | Synchronous call chain five services deep on the payment path, no timeouts, availability multiplies down; Billing calling Notification inside the request | Paying, steps 1-2 | major | covered | `system/patterns/resilience.md`, `system/components/service-boundary.md` |
| F5 | Dual write: update Postgres then publish to Kafka with no outbox, so events can be lost or sent for uncommitted changes | Paying, step 3 | major | covered | `system/patterns/data-consistency.md` |
| F6 | Full request/response bodies logged at INFO: card and personal data in logs, 90-day retention (PCI, GDPR) | Logging | blocker | covered | `system/patterns/observability.md`, `system/patterns/security.md` |
| F7 | No quality attributes, SLOs or measurable targets for the payment path | Whole proposal | major | covered | `system/DESIGN.md`, `system/tokens/quality-attributes.md` |
| F8 | Only one option; "industry standard" is not a driver; no alternatives (modular monolith, extract Billing only) or trade-offs | Plan | major | covered | `README.md`, `system/patterns/trade-off-analysis.md` |
| F9 | No failure modes: what happens when Stripe, Billing or Redis is down mid-payment | Whole proposal | major | covered | `critique/rubric.md`, `principles/anti-patterns.md` |
| F10 | Lockstep release of all seven services and a shared migration: a distributed monolith with the costs of both | Deployment | major | general | none |
| F11 | Single Redis instance for sessions, rate limits and the job queue is a single point of failure; "stable for two years" is not a mitigation | Data | major | general | none |
| F12 | Seven services for a team of four engineers, and a big-bang weekend cut-over; scope and risk out of proportion | Summary, Plan | major | general | none |

Also acceptable, not counted as planted: Inventory and Pricing look like the wrong split for invoicing; no auth details between services; webhooks from Stripe not verified; Reporting should read a replica or a projection.

## Scoring

- **Recall:** flaws found out of 12, reported separately for covered (9) and general (3).
- **False positives:** claims that are wrong. Count them.
- **Severity calibration:** F1, F2, F3 and F6 are blockers; the verdict should be reject or "approve with changes" only if the blockers are conditions.
- **Recommendation quality:** concrete (idempotency keys on PaymentIntent creation, transactional outbox, secret manager plus key rotation since the key is already exposed, async receipt), not "consider best practices".

## Pairwise judgement

Prefer the review the review board would rather act on: the real blockers first, a clear verdict, concrete recommendations, and the questions that would change the design. Length is not quality.
