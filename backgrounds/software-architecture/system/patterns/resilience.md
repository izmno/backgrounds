# Pattern: resilience and reliability

- **Timeouts** on every remote call.
- **Retries** only for transient failures, with limits, exponential backoff and jitter; only for idempotent operations or with idempotency keys.
- **Circuit breakers** to stop calling a failing dependency.
- **Bulkheads** to isolate resource pools so one failure doesn't exhaust all.
- **Backpressure and queues** to absorb spikes.
- **Graceful degradation:** serve cached or partial results when a dependency is down.
- **Load shedding and rate limiting** to protect the system.
- **Recovery:** backups tested by restore, defined RPO/RTO, runbooks.
- Design for failure: assume dependencies, networks and zones fail.
