# Platform notes

## Cloud and containers
- Prefer managed services for databases, queues and identity unless there is a reason not to.
- Design stateless services; keep state in managed stores.
- Use health checks, resource limits and graceful shutdown in orchestrated environments (e.g. Kubernetes).

## Language and stack
Follow the organisation's standard stack unless the drivers justify a deviation; record deviations in an ADR.

## Deliberate breaks
Record any platform convention deliberately broken, and why. None yet.
