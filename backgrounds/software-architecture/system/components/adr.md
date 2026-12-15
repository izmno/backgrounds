# ADR (Architecture Decision Record)

**Purpose:** records one significant decision and its rationale.

## Template
```
# ADR-NNN: <title>
Status: proposed | accepted | superseded by ADR-MMM | deprecated
Date: YYYY-MM-DD
Deciders: <who>

## Context
The problem, drivers, constraints. What forces the decision.

## Options considered
1. <Option A>: pros / cons against the drivers
2. <Option B>: pros / cons
3. <Option C>: pros / cons

## Decision
We chose <option> because <reasons tied to drivers>.

## Design and failure handling
How the chosen option works: components, data flow, where consistency and
idempotency are enforced. Then each way it can fail (a dependency down or slow,
a duplicate, lost or out-of-order message, a crash between two steps, a bad
deploy) and how the design detects it and recovers, with the numbers (rates,
timeouts, backlog during an outage) that show the drivers still hold.

## Consequences
Positive, negative (trade-offs accepted), risks, follow-ups.
How we will know if it was wrong (fitness function or signal).
```

## Do / don't
- Do write ADRs when the decision is costly to reverse or affects multiple teams.
- Do link superseded ADRs instead of editing history.
- Don't write an ADR after the fact to justify a decision without alternatives.
