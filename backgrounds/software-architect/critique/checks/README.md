# Hard checks

Cheap, reliable checks that run before judgement:

| Check | What it verifies | Tooling |
|---|---|---|
| ADR present | Every significant decision has context, options, decision, design and failure handling, consequences | `adr-sections.mjs` |
| Dependency rules | No forbidden dependencies or cycles between modules | Architecture tests (e.g. import linters, dependency-cruiser, ArchUnit) |
| Secrets | No secrets committed | Secret scanning |
| Dependencies | No known vulnerable dependencies | Dependency scanning |
| Contracts | API changes backward compatible | Contract tests, schema diff |
| Observability | New services emit logs, metrics, traces | Deployment checklist |
| Fitness functions | Architectural characteristics hold | See `system/tokens/fitness-functions.md` |
