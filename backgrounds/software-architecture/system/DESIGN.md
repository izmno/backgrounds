# DESIGN.md (one-file wrapper)

For agents that read a single file. Source of truth: the other files in this background.

- **Start from drivers:** top quality attributes with measurable targets, constraints, business drivers (`tokens/decision-drivers.md`).
- **Boundaries first:** find modules by business capability and rate of change; keep domain logic independent of frameworks and infrastructure.
- **Options, not one answer:** propose at least two viable options and compare them against the drivers.
- **Record decisions:** one ADR per significant decision (`components/adr.md`).
- **Data:** one owner per data set; choose consistency explicitly; plan for idempotency.
- **Failure is normal:** timeouts, bounded retries, circuit breakers, graceful degradation, recovery.
- **Operability:** logs, metrics, traces and SLOs designed in.
- **Security:** threat-model at boundaries; least privilege; secrets managed.
- **Evolve:** fitness functions guard the architecture as it changes.
