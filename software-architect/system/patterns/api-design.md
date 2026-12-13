# Pattern: API design

- Design around resources or use cases, named in the domain's language.
- Explicit contracts (OpenAPI, Protobuf, JSON Schema), versioned; additive changes preferred.
- Consistent errors: status/code, message, details; no internal leakage.
- Pagination, filtering and limits on list endpoints.
- Idempotent writes where clients may retry (idempotency keys).
- Backward compatibility rules documented; deprecations announced with timelines.
- Consumer-driven contract tests for important integrations.
