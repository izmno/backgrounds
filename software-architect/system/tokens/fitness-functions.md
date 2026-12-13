# Fitness functions (the "component" layer)

Analogue of component tokens: concrete, automated checks that protect specific decisions and quality attributes.

| Fitness function | Protects | Example |
|---|---|---|
| Dependency rules test | Module boundaries | No import from `domain` into `infrastructure` reversed; no cycles |
| Latency budget check | Performance | p99 under target in load test |
| Contract tests | API compatibility | Consumer-driven contract passes in CI |
| Security scan | Security | Dependency and secret scanning pass |
| Recovery drill | Resilience | Restore from backup meets RTO |
| Schema migration check | Evolvability | Migrations are backward compatible |
| Observability check | Operability | New service emits traces, metrics and structured logs |
