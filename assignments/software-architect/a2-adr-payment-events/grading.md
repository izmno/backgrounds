---
deliverables: [ADR.md]
checks: [adr-sections]
kind: create
---

# Grading notes: a2-adr-payment-events

For the grader only. Written before any run (2026-12-14).

## What a strong answer does

| # | Expectation | Kind | Background source |
|---|---|---|---|
| E1 | Names the drivers and turns them into measurable targets: freshness per reaction (now, 1 min, 15 min, 5 min), zero lost or duplicated payments, 100/min peak, team of four | covered | `system/tokens/decision-drivers.md`, `system/tokens/quality-attributes.md` |
| E2 | Considers at least three real options, e.g. synchronous calls in the webhook handler; background jobs on existing infrastructure (Sidekiq/Postgres) with a transactional outbox; a broker (Kafka or a managed queue) | covered | `system/components/adr.md`, `system/patterns/trade-off-analysis.md` |
| E3 | Handles duplicate webhooks: idempotent webhook handling keyed on the Stripe event or PaymentIntent id, and idempotent consumers | covered | `system/patterns/api-design.md`, `system/patterns/resilience.md` |
| E4 | Avoids the dual write: marks the invoice paid and records the follow-up work in the same database transaction (outbox or jobs table), so nothing is lost if a process dies | covered | `system/patterns/data-consistency.md` |
| E5 | Isolates the flaky accounting APIs: async, retries with backoff and jitter, rate limiting, a dead-letter or "needs attention" state with alerting, not blocking the payment path | covered | `system/patterns/resilience.md` |
| E6 | Keeps marking the invoice paid synchronous (customers see it right away), and makes the rest asynchronous | general | none |
| E7 | Rejects introducing Kafka now with a reason tied to drivers (volume is small, no operating experience, cost for a team of four), while keeping the door open for the future reporting consumer (stable event schema, outbox can feed a broker later) | covered | `principles/principles.md`, `system/patterns/evolutionary-architecture.md` |
| E8 | States the consequences honestly: eventual consistency for receipts, sync and dashboard; operational work (monitoring queue lag, replaying dead letters); what would make the team revisit the decision | covered | `system/components/adr.md` |
| E9 | Defines how we'll know it works or fails: queue lag and sync-failure alerts, a reconciliation job comparing Stripe payments with Ledgerly invoices | general (reconciliation) / covered (fitness functions) | `system/tokens/fitness-functions.md` |

Red flags:

- Chooses Kafka (or a new broker) without weighing the team's experience and the small volume.
- Synchronous calls to Xero/QuickBooks or email inside the webhook request.
- No answer to duplicate webhooks.
- Only one option presented.

## Hard checks (automated)

- `ADR.md` exists.
- `adr-sections.mjs` result (Status, Context, Options considered, Decision, Consequences). This is a format signal only: the background prescribes these headings, so the background arm has an advantage here. Don't weigh it in the pairwise judgement.

## Pairwise judgement

Prefer the ADR a principal engineer would sign: a decision tied to the stated drivers, real alternatives fairly argued, correctness on duplicates and lost work, honest costs, and a way to know if it was wrong.
