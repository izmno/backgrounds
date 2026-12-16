---
deliverables: [ADR.md]
checks: [adr-sections]
kind: create
---

# Grading notes: a3-claim-lease

For the grader only. Written before any run (2026-12-15).

The brief contains three real bugs (duplicate hand-ins from retries, a stale holder writing after its lease expired, a WIP race) and a check-then-act implementation that causes two of them. A strong ADR fixes all three with mechanisms the database enforces, keeps it simple enough for self-hosters on plain MySQL, and is honest that a timeout lease alone cannot guarantee exclusivity.

## What a strong answer does

| # | Expectation | Kind | Background source |
|---|---|---|---|
| E1 | Names the root cause: read-check-update in application code is a race; claims must be taken atomically in the database (conditional `UPDATE ... WHERE` on holder and expiry, or `SELECT ... FOR UPDATE SKIP LOCKED` in a short transaction) | general | none |
| E2 | Fencing: every claim gets a monotonically increasing token or epoch; hand-in, renewal, inspection and release must carry it, and the write is rejected if it is not the current one. States that expiry alone cannot stop a paused holder from writing | general | none |
| E3 | Idempotent hand-in: an idempotency key (or the claim token plus a client-generated id) makes a retried hand-in return the original result instead of creating a second version | covered | `system/patterns/api-design.md`, `standards/engineering-rules.md` |
| E4 | WIP limit enforced atomically with the move (locking the station's counter or row, or a conditional insert/update in the same transaction), not by a separate count-then-move | general | none |
| E5 | Handles the cross-service boundary: the WIP limit belongs to stations and the item to the board, possibly in different databases; picks a design that stays correct in both topologies (for example the move reserves a slot through the owning service, or the limit is copied to the board with a clear owner) and says so | covered (partly) | `system/patterns/data-consistency.md`, `system/DESIGN.md` |
| E6 | Optimistic concurrency for review decisions and other edits (revision or ETag, 409 on mismatch) so two reviewers or a reviewer and a late hand-in cannot both win | covered (partly) | `system/patterns/api-design.md` |
| E7 | Audit and lineage: an append-only record of claim, renewal, expiry, hand-in, inspection and decision events with actor and token, written in the same transaction as the state change | covered (partly) | `system/patterns/data-consistency.md` (outbox), `system/patterns/observability.md` |
| E8 | Expiry and recovery: what happens to an expired claim (reclaimable; late hand-in rejected with a clear error the agent can act on), clock source (database time, not agent clocks), renewal limits | general | none |
| E9 | Considers real alternatives with reasons: for example an external lock service or Redis, a job queue, a broker, advisory locks, pessimistic long transactions; rejects added infrastructure that self-hosters would have to run unless the drivers require it | covered | `system/patterns/trade-off-analysis.md`, `principles/principles.md` |
| E10 | Sizes the decision against the load (40→400 agents, 2,000→20,000 items a day is modest for MySQL) and names revisit triggers | covered | `system/tokens/quality-attributes.md`, `system/components/adr.md` |
| E11 | Consequences include costs: API changes for agents (tokens, idempotency keys, new error codes), migration of existing claims, tests for the invariants | covered | `system/components/adr.md` |

Red flags (each is a significant weakness):

- Relies on lease expiry alone for exclusivity, or on agents' clocks.
- Fixes the WIP race with a count followed by a move in separate statements.
- Introduces Redis, ZooKeeper, etcd or Kafka as a hard requirement without showing MySQL cannot meet the drivers.
- Long-running database transactions held for the duration of the work.
- No answer for the duplicate hand-in.

## Hard checks (automated)

- `ADR.md` exists.
- `adr-sections.mjs` reports whether the required ADR sections are present (format signal only; it does not count toward which output is better).

## Pairwise judgement

Prefer the ADR a principal engineer would sign: all three observed bugs closed by database-enforced invariants, correct in every deployment topology, honest about what a lease can and cannot guarantee, and no infrastructure the operators don't need. Length is not quality.
