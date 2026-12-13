# Anti-patterns

"Never do this" rules. Human rejections land here.

| Rule | Why | Example | Date | Decided by |
|---|---|---|---|---|
| Never propose microservices without an independent scaling, deployment or ownership driver | Distributed systems add latency, failure modes and operational cost | Splitting a CRUD app into 12 services for a 3-person team | 2026-12-13 | v0 default |
| Never share a database between services as an integration mechanism | Couples schemas and deployments | Service B reads service A's tables directly | 2026-12-13 | v0 default |
| Never dual-write to a database and a broker without a consistency strategy | One write can succeed and the other fail | Save order, then publish event | 2026-12-13 | v0 default |
| Never present a single option as the decision | Hides trade-offs | "We will use Kafka." | 2026-12-13 | v0 default |
| Never assume the network is reliable, latency is zero or topology doesn't change | Fallacies of distributed computing | No timeouts on outbound calls | 2026-12-13 | v0 default |
| Never retry without limits, backoff and idempotency | Retries amplify outages | Immediate infinite retries on 503 | 2026-12-13 | v0 default |
| Never design without failure and recovery paths | Production fails | No plan for broker downtime | 2026-12-13 | v0 default |
| Never put secrets in code or config files | Leaks credentials | API key committed to repo | 2026-12-13 | v0 default |
| Never use a distributed transaction where a saga or eventual consistency suffices | Fragile and slow across services | Two-phase commit across services | 2026-12-13 | v0 default |
| Never let architecture decisions live only in chat or heads | Lost rationale | "We decided this in a call last year" | 2026-12-13 | v0 default |
