# Quality and security baselines (gates)

Analogue of WCAG AA for design: minimum requirements a proposal must meet.

| Area | Baseline |
|---|---|
| Security | OWASP ASVS level appropriate to risk; OWASP Top 10 addressed; threat model for new trust boundaries |
| Secrets | Managed secret storage; none in code, images or logs |
| Data protection | Encryption in transit and at rest; personal data minimised; GDPR lawful basis and retention respected |
| Reliability | SLOs defined for user-facing paths; timeouts on remote calls |
| Recovery | Backups with tested restores; RPO/RTO stated |
| Observability | Structured logs, metrics, traces for new services |
| Deployability | Automated deployment with rollback |
| Compatibility | API and schema changes backward compatible or versioned |
