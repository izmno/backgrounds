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

## Consequences
Positive, negative (trade-offs accepted), risks, follow-ups.
How we will know if it was wrong (fitness function or signal).
```

## Do / don't
- Do write ADRs when the decision is costly to reverse or affects multiple teams.
- Do link superseded ADRs instead of editing history.
- Don't write an ADR after the fact to justify a decision without alternatives.
