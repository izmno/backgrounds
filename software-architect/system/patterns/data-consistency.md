# Pattern: data consistency

- **Single owner:** one service owns each data set.
- **Strong consistency** inside one transactional boundary (one database).
- **Across services:** prefer eventual consistency with events; use sagas (orchestration or choreography) for multi-step business transactions, with compensations.
- **Transactional outbox:** write the event to an outbox table in the same transaction as the data; a relay publishes it. Avoids dual writes.
- **Idempotency:** consumers handle duplicates safely (idempotency keys, deduplication).
- **Ordering:** don't assume global order; use partition keys where order matters.
- **Reconciliation:** jobs that detect and repair drift.
- State the staleness users may observe.
