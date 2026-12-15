# Software architecture: competency map

What the [`software-architecture`](../backgrounds/software-architecture/README.md) background must be able to do. Format and levels: see [README](README.md).

## Model company

A small product company building **Assemble** greenfield: a self-hostable dashboard for running an AI software factory as an assembly line of stations. AI agents (through an MCP server and API keys) and people claim work items with time-limited leases, hand in artifacts, inspect them, review them and send them back. The system is a Go modular monolith: one binary that runs every service in one process or each service on its own; each service owns a prefixed logical MySQL schema with no cross-service foreign keys, and operators choose one database or one per service. A spec-first OpenAPI gateway serves a React dashboard; people sign in with OIDC (authorization code with PKCE, server-side sessions); automation uses API keys. It ships as one container image and a Helm chart, and customers run it themselves.

The setting is modelled on the open-source [Assemble](https://github.com/izmno/assemble) project. Assignments describe it in their own words and use synthetic inputs only.

What makes this harder than a generic SaaS: work coordination must stay correct when agents are slow, crash or retry; boundaries must hold in every deployment topology; the MCP endpoint is an attack surface where content written by one agent becomes input to the next; and operators you never meet upgrade on their own schedule, skipping versions.

## Goals

- **G1. Correct under agents.** No work is lost, done twice or applied by someone who no longer holds it, whatever agents, networks and clocks do.
- **G2. Secure by default for self-hosters.** Identities, keys and agent tools give the least access needed; untrusted content stays untrusted.
- **G3. Evolvable and operable.** Decisions are explicit and revisitable; the system can split, scale and upgrade without rewrites or data loss, run by operators who are not the authors.

## Competencies

Weights add up to 100.

| # | Competency | Wt | Goals | What good looks like | Maps to |
|---|---|---|---|---|---|
| A1 | Module boundaries and data ownership | 10 | G3 | Each module owns its schema; no cross-module joins, foreign keys or imports of internals; boundaries hold whether modules run in one process on one database or split; split criteria are explicit. | SEI duties/skills/knowledge; SFIA ARCH; modular monolith practice |
| A2 | Work-coordination correctness | 10 | G1 | Claims, leases and hand-ins are atomic; a stale holder cannot write (fencing epoch); submissions are idempotent; optimistic concurrency on revisions; WIP limits enforced in the same transaction as the move; an audit trail of every transition. | Kleppmann on fencing tokens; MySQL `SKIP LOCKED` queue practice |
| A3 | Agent and MCP security | 10 | G2 | MCP endpoint is an OAuth resource server done right (audience checks, no token passthrough, sessions are not authentication, Origin checks); tools are narrow and check station, lease and role on the server; content written by agents is untrusted for the next agent and for the browser. | MCP 2025-11-25 authorization and security best practices; OWASP LLM Top 10 2025; OWASP Top 10 for Agentic Applications |
| A4 | Cross-module consistency | 9 | G1, G3 | Recognises writes that silently rely on one transaction; uses outbox, idempotent consumers or sagas where modules may be on different databases; application-level referential integrity. | Microservices and modular monolith patterns |
| A5 | Identity and access | 9 | G2 | Tokens stay on the server (BFF); CSRF defences that match the cookie policy; API keys prefixed, hashed, scoped, expiring and rotatable; each agent its own principal; RBAC mapped from configurable IdP claims. | RFC 9700 (OAuth 2.0 security BCP); OWASP OAuth cheat sheet |
| A6 | Self-hosting operability and upgrades | 9 | G3 | Migrations run once, locked, reversible where possible; expand/contract across releases; skip-version and mixed-version upgrades planned; no hard dependency the operator must run without good reason. | Expand/contract (parallel change); Helm hook guidance |
| A7 | Quality-attribute elicitation | 8 | G1, G3 | Turns drivers into measurable scenarios (stimulus, environment, response measure) and ranks them; derives agent-specific ones (lease expiry, rework rate, token cost). | SEI quality-attribute scenarios and ATAM; iSAQB CPSA-F 2025.1 |
| A8 | API contract and evolution | 7 | G3 | Spec-first; ETags and error codes designed; breaking changes detected in CI; REST, MCP tools and their descriptions versioned together. | OpenAPI practice; MCP tool design |
| A9 | Decisions and documentation | 7 | G3 | ADRs with real options, consequences, reversibility and revisit triggers; C4 views kept current; says "don't build it" when that is right. | Nygard ADRs (Thoughtworks Radar: Adopt); C4 model |
| A10 | Evolution guardrails | 6 | G3 | Turns decisions into fitness functions: boundary checks, topology boot tests, wrong-audience token rejection. | Building Evolutionary Architectures; Thoughtworks Radar |
| A11 | Observability and reliability | 6 | G1, G3 | Traces and metrics correlated by item, agent and lease epoch; product SLIs (claim latency, lease expiries, send-backs); burn-rate alerts; degradation and recovery paths. | Google SRE workbook; OpenTelemetry |
| A12 | Facilitation and influence | 5 | G3 | Runs reviews and advice forums; seeks advice from those affected; resolves disagreement with evidence; calibrates severity. | Architecture advice process; ATAM; SEI |
| A13 | Supply chain and release integrity | 4 | G2 | Signed images, SBOMs and provenance; a way for self-hosters to verify what they run. | SLSA; Sigstore |

## Levels

| # | L1 Applies | L2 Notices | L3 Weighs | L4 Adapts | L5 Teaches |
|---|---|---|---|---|---|
| A1 | Keeps code in its module and schema prefix | Spots cross-module imports, SQL and foreign keys | Decides split criteria (scaling, cadence, ownership) | Makes boundaries hold in every topology and database layout | Writes boundary checks others extend |
| A2 | Implements an atomic claim | Spots lease-expiry races, double hand-ins and WIP overshoot | Chooses fencing, idempotency and concurrency mechanisms and their costs | Designs lease, epoch and send-back semantics for slow, retrying agents | Codifies invariants and tests |
| A3 | Validates bearer tokens and audience | Spots token passthrough, missing Origin checks and injection paths | Scopes tools and autonomy against excessive agency | Designs provenance and untrusted-content handling across agent chains | Owns the agent trust model and threat model |
| A4 | Uses an outbox template | Notices writes that assume one transaction | Picks outbox, saga or synchronous call per case | One mechanism that works on one database or many | Reviews designs; teaches the patterns |
| A5 | Wires OIDC login and API keys | Spots tokens in the browser, plaintext keys, missing CSRF | Weighs BFF vs tokens in the SPA, key formats, rotation | Models agents as scoped principals; IdP-agnostic RBAC | Owns the auth architecture |
| A6 | Writes a migration and Helm values | Spots racing or irreversible migrations | Chooses migration job vs startup migration with a lock | Designs expand/contract and skip-version upgrades | Publishes the operator upgrade contract |
| A7 | Writes a scenario from a template | Notices unmeasurable requirements | Ranks a utility tree against business drivers | Derives agent-specific scenarios | Facilitates quality-attribute workshops |
| A8 | Writes spec-first endpoints | Spots breaking changes and missing ETags | Chooses versioning and compatibility windows | Versions REST, MCP tools and descriptions together | Sets API standards and CI gates |
| A9 | Writes an ADR in the house format | Notices undocumented significant decisions | Records options, honest negatives, reversibility | Keeps views and ADRs current as the system evolves | Coaches decision writing |
| A10 | Adds a lint or architecture test | Notices drift CI does not catch | Chooses which characteristics to automate | Turns ADRs into fitness functions | Owns the fitness-function suite |
| A11 | Instruments with OpenTelemetry | Spots missing correlation (agent, item, epoch) | Defines SLIs and burn-rate alerts | Defines product SLIs for the line | Runs the SLO practice |
| A12 | Presents designs clearly | Seeks advice from those affected | Resolves disagreement with evidence | Runs the advice process across teams | Mentors engineers into architecture |
| A13 | Builds reproducible images | Notices unsigned artifacts or missing SBOMs | Chooses a SLSA target | Gives self-hosters a verification path | Owns release-integrity policy |

## Coverage

| Assignment | Archetype | Competencies (primary first) | Level | Split |
|---|---|---|---|---|
| [`a1-review-proposal`](../assignments/software-architecture/a1-review-proposal/) | review | A4, A5, A1, A11, A12 | L2 | train |
| [`a2-adr-payment-events`](../assignments/software-architecture/a2-adr-payment-events/) | create | A9, A4, A7 | L3 | train |
| [`a3-claim-lease`](../assignments/software-architecture/a3-claim-lease/) | create | A2, A8, A4, A9 | L3–L4 | train |
| [`a4-mcp-design-review`](../assignments/software-architecture/a4-mcp-design-review/) | review | A3, A5, A8 | L2–L3 | train |
| [`a5-split-proposal`](../assignments/software-architecture/a5-split-proposal/) | review | A1, A4, A6, A7, A12 | L3 | validation |
| [`a6-rename-upgrade`](../assignments/software-architecture/a6-rename-upgrade/) | create | A6, A8, A4 | L3–L4 | train |

Gaps: A7 as a primary skill (a quality-attribute workshop from a product brief), A10 (fitness functions as code), A11 (incident to structural fix) and A13 have no assignment yet.

## Sources

Summarised, not copied. Several were read through search summaries only; the MCP specification was read in full.

- Clements et al., SEI, [The Duties, Skills, and Knowledge of Software Architects](https://sei.cmu.edu/library/the-duties-skills-and-knowledge-of-software-architects) (2006).
- SFIA Foundation, [SFIA 9: solution architecture (ARCH)](https://sfia-online.org/en/skillcode/9/ARCH).
- iSAQB, [CPSA-Foundation curriculum 2025.1](https://www.isaqb.org/news/new-cpsa-f-curriculum-version-2025-1-published/).
- SEI, [Architecture Tradeoff Analysis Method](https://sei.cmu.edu/library/architecture-tradeoff-analysis-method-collection/).
- Model Context Protocol, [Authorization](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization) and [Security best practices](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices), version 2025-11-25.
- OWASP, [Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/) and [Top 10 for Agentic Applications](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/).
- IETF, [RFC 9700: Best Current Practice for OAuth 2.0 Security](https://datatracker.ietf.org/doc/rfc9700/) (2025).
- GitHub, [Behind GitHub's new authentication token formats](https://github.blog/engineering/platform-security/behind-githubs-new-authentication-token-formats/).
- Martin Fowler, [Parallel change](https://martinfowler.com/bliki/ParallelChange.html) and [Architecture decision record](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html).
- Google, [SRE workbook: alerting on SLOs](https://sre.google/workbook/alerting-on-slos/).
- Thoughtworks, [Architectural fitness function](https://www.thoughtworks.com/radar/techniques/architectural-fitness-function).
- Will Larson, [Staff archetypes](https://staffeng.com/guides/staff-archetypes/).
- [SLSA](https://slsa.dev/) supply-chain levels.
