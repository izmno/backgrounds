# Pattern: evolutionary architecture

- Prefer incremental change over big rewrites.
- **Strangler fig:** replace parts of a legacy system gradually behind a routing layer.
- **Branch by abstraction:** introduce an abstraction, migrate callers, swap implementation, remove.
- **Expand and contract** for schema and API changes: add new, migrate, remove old.
- **Feature flags** to decouple deploy from release.
- **Fitness functions** in CI guard architectural characteristics.
- Keep decisions reversible where cheap; isolate irreversible ones behind interfaces.
