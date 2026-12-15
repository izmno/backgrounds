# Quality attributes (the architect's "primitives")

Analogue of design primitives: the raw qualities a design trades off. Pick the few that drive this system and make them measurable.

| Attribute | Measurable as | Typical tactics |
|---|---|---|
| Performance | Latency p50/p95/p99, throughput | Caching, async processing, indexing, batching |
| Scalability | Load growth without redesign; cost per unit | Stateless services, horizontal scaling, partitioning |
| Availability | Uptime %, SLO | Redundancy, failover, graceful degradation |
| Reliability | Failure rate, MTBF | Retries with limits, idempotency, testing |
| Resilience | Recovery time after failure | Timeouts, circuit breakers, bulkheads, queues |
| Consistency | Staleness bounds, invariants held | Transactions, sagas, reconciliation |
| Security | Vulnerabilities, blast radius | Least privilege, defence in depth, encryption |
| Maintainability | Time to change safely | Modularity, clear boundaries, tests |
| Observability | Time to detect and diagnose | Logs, metrics, traces, SLOs |
| Deployability | Deployment frequency, rollback time | CI/CD, small releases, feature flags |
| Cost | Infra and operational cost | Right-sizing, managed services, usage limits |
| Evolvability | Cost of changing direction | Loose coupling, abstractions at boundaries |
