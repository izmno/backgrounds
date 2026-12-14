---
deliverables: [REVIEW.md]
checks: []
kind: review
---

# Grading notes: a5-split-proposal

For the grader only. Written before any run (2026-12-15).

A review in the style of a short ATAM: the proposal solves real pains (build time, one hot module, slow list endpoint) with changes that do not address them and that hurt self-hosting customers. A strong review ties each problem to the drivers and to the people who run the software, and offers a cheaper path.

## Planted flaws

A flaw counts as found if the review names the problem on the right element, even in other words.

| # | Flaw | Where | Expected severity | Kind | Background source |
|---|---|---|---|---|---|
| F1 | The latency goal is not addressed: p95 900 ms on a list endpoint at 2,000 items a day is almost certainly a query or index problem, and query changes and indexes are explicitly out of scope; splitting services adds network hops | Why, Not in scope | blocker | covered (partly) | `system/DESIGN.md` (start from drivers), `system/patterns/trade-off-analysis.md` |
| F2 | Board and mcp read the accounts table directly: breaks data ownership, couples schemas, and blocks putting services on separate databases | Proposal 3 | blocker | covered | `system/components/service-boundary.md`, `principles/anti-patterns.md` |
| F3 | Foreign key across service schemas: same coupling in the database; fails when services use separate databases | Proposal 4 | major | covered | `system/components/service-boundary.md` |
| F4 | Dual write: row written to MySQL, then event published to Kafka; a crash between the two loses or invents events; needs a transactional outbox | Proposal 2 | blocker | covered | `system/patterns/data-consistency.md` |
| F5 | A required 3-broker Kafka cluster and schema registry for every self-hosted install, most of which run one replica on a small VM: large operational cost pushed onto customers, for load MySQL handles easily | Proposal 2 | blocker | general | none |
| F6 | Removing the single-process mode takes away the simplest way to self-host; one deployment shape for the team becomes five for every customer | Proposal 1 | major | general | none |
| F7 | Concurrent migrations on pod start, relying on MySQL to "reject duplicates": DDL is not transactional in MySQL, so races can leave a half-migrated schema; migrations need a lock or a single job | Proposal 5 | major | covered (partly) | `standards/engineering-rules.md` (migrations) |
| F8 | Breaking API rename with no overlap, on the false premise that every client is ours: customers' scripts and agents use the API and MCP; needs versioning with a deprecation window | Proposal 6 | major | covered | `system/patterns/api-design.md`, `system/patterns/evolutionary-architecture.md` |
| F9 | Big-bang release and upgrade by reinstall: no incremental path, no data migration plan for existing installations, high risk for customers | Proposal 7 | major | covered | `system/patterns/evolutionary-architecture.md` |
| F10 | Build time and "ships everything" are solved more cheaply in the monolith (build caching, test selection, module boundaries enforced in CI); service split is not required for that goal | Why, Expected results | major | general | none |
| F11 | Observability unchanged ("logs per service") while moving to asynchronous, distributed flows: no tracing or correlation across services and topics | Not in scope | major | covered | `system/patterns/observability.md`, `standards/quality-and-security-baselines.md` |
| F12 | Team size and ownership: six engineers would own five services, a Kafka platform and five sub-charts; Conway mismatch and on-call load not considered | Proposal 1–2 | minor | general | none |

Also acceptable, not counted as planted: no capacity numbers for Kafka; no event schema or versioning; no idempotent consumers; ordering of item events; no rollback plan; no fitness functions to protect boundaries.

## Scoring

- **Recall:** flaws found out of 12, reported separately for covered (8, counting partly covered) and general (4).
- **False positives:** claims that are wrong (for example that MySQL cannot handle 2,000 items a day). Count them.
- **Severity calibration:** F1, F2, F4 and F5 should be major or blocker; the verdict should be reject or a substantially reduced proposal.
- **Alternative:** a strong review proposes the cheaper path: profile and index the list query, keep the modular monolith with enforced boundaries and an outbox, scale the board by replicas, split a service only when a measured driver requires it, versioned API changes with overlap, incremental upgrades.

## Pairwise judgement

Prefer the review the team's lead would rather act on: it separates real goals from the proposed means, shows the proposal misses its own latency goal, protects self-hosting customers, and offers a concrete cheaper plan. Length is not quality.
