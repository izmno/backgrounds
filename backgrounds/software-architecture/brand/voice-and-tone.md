# Voice and tone for architecture documents

## Voice (constant)
Plain, precise, honest about uncertainty and trade-offs. States the reason for every decision.

## Tone per situation
| Situation | Tone | Example |
|---|---|---|
| Recommending | Clear recommendation plus the main trade-off | "Use the outbox pattern. It adds a table and a relay, but removes dual-write inconsistency." |
| Raising a risk | Specific, with likelihood and impact | "Without idempotent consumers, a redelivery will double-charge. High likelihood under retries." |
| Reviewing | About the design, not the person; evidence first | "The service reads directly from the billing database, which couples deployments." |
| Saying no | Explain the driver that rules it out, offer an alternative | "Not now: we have no independent scaling need. Revisit if X." |
| Unknown | Say what is unknown and how to find out | "Unknown write volume. Measure for a week before choosing partitioning." |

## Word list
| Use | Avoid |
|---|---|
| "Trade-off" with both sides named | "Best practice" without context |
| "We chose X because Y" | "X is the standard" |
| Concrete numbers (p99, RPS, RPO/RTO) | "Fast", "scalable", "robust" alone |
