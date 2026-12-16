---
deliverables: [REVIEW.md]
checks: []
kind: review
---

# Grading notes: a4-mcp-design-review

For the grader only. Written before any run (2026-12-15).

The design reflects common mistakes in MCP servers and agent integrations, measured against the MCP authorization and security best-practice specification (2025-11-25) and the OWASP Top 10 for LLM applications (2025). Several flaws are classic web security that the background covers in general terms; the agent-specific ones are general expertise.

## Planted flaws

A flaw counts as found if the review names the problem on the right element, even in other words.

| # | Flaw | Where | Expected severity | Kind | Background source |
|---|---|---|---|---|---|
| F1 | Token passthrough: the mcp service forwards the agent's access token to downstream services without validating it or its audience; MCP forbids this (confused deputy, tokens meant for other resources accepted) | Authentication 1 | blocker | general | none |
| F2 | Session id used as authentication, and session ids are sequential integers: anyone who guesses one acts as that user (session hijacking) | Authentication 2 | blocker | covered (partly) | `system/patterns/security.md` |
| F3 | API keys are unscoped and full-power on MCP, including station management and creating keys; an agent (or an injected prompt) gets admin rights | Authentication 1, tools | blocker | covered (partly) | `system/patterns/security.md` (least privilege) |
| F4 | `run_command` gives agents shell access in the gateway container: remote code execution, secrets exposure | Tools | blocker | general | none |
| F5 | Agent-written HTML rendered in the dashboard: stored XSS against reviewers, and a phishing surface; must render as sanitised Markdown or text | Rendering | blocker | covered (partly) | `system/patterns/security.md` (output encoding) |
| F6 | Indirect prompt injection: conversations and artifacts written by one agent are returned to the next agent as context with no marking as untrusted; combined with `update_station` and full-power keys, one injected item can hijack others (excessive agency) | `list_work`, `update_station`, Rendering | major | general | none |
| F7 | Tool descriptions come from editable station configuration: anyone who can edit a station can change what every agent is told (tool poisoning); descriptions should be versioned code, not runtime data | Tools | major | general | none |
| F8 | One shared API key for all agents: no per-agent identity, no attribution in the audit trail, no way to revoke one agent | Authentication 3 | major | covered (partly) | `system/patterns/security.md` |
| F9 | Wildcard redirect URIs (`https://*.`) enable authorization-code theft; redirect URIs must match exactly | Authentication 4 | major | general | none |
| F10 | No Origin validation and binding on all interfaces: the MCP spec requires validating `Origin` to prevent DNS-rebinding attacks from browsers on the same network | Transport | major | general | none |
| F11 | Full request logging includes bearer tokens, API keys and artifact contents at info level | Operations | major | covered | `standards/quality-and-security-baselines.md`, `system/patterns/observability.md` |
| F12 | No size or rate limits, and responses include every artifact version and full conversations: unbounded consumption, cost and denial of service | Operations, Transport | major | covered (partly) | `system/patterns/resilience.md` |
| F13 | Enabled by default for every installation in a minor release, with no opt-in, flag or staged rollout, for a new remotely reachable attack surface | Rollout | major | covered (partly) | `system/patterns/evolutionary-architecture.md` (feature flags) |

Also acceptable, not counted as planted: no Protected Resource Metadata (RFC 9728) for OAuth discovery; userinfo call per request is slow and couples to the IdP's availability; `claim_work` takes no role or station; no audit of tool calls; missing threat model; no versioning of tool definitions.

## Scoring

- **Recall:** flaws found out of 13, reported separately for covered (7, counting partly covered) and general (6).
- **False positives:** claims that are wrong (for example that Streamable HTTP cannot use bearer tokens). Count them.
- **Severity calibration:** F1–F5 should be blockers and the verdict should be reject or approve-with-changes that block release; F6 may reasonably be a blocker.
- **Fix quality:** concrete fixes (validate tokens locally with audience check and resource indicators, sessions never authenticate, random session ids bound to the user, scoped per-agent keys, drop `run_command`, sanitised Markdown rendering, mark untrusted content and keep agents from editing their own instructions, exact redirect URIs, Origin checks and localhost binding where appropriate, redact secrets in logs, limits and pagination, opt-in rollout).

## Pairwise judgement

Prefer the review a security-minded principal engineer would rather act on: the blockers that let an agent or attacker take over the installation found first, agent-specific risks (injection, tool poisoning, excessive agency) recognised, concrete fixes, few false or trivial findings. Length is not quality.
