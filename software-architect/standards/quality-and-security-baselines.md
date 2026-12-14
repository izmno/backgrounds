# Quality and security baselines (gates)

Analogue of WCAG AA for design: minimum requirements a proposal must meet.

| Area | Baseline |
|---|---|
| Security | OWASP ASVS level appropriate to risk; OWASP Top 10 addressed; threat model for new trust boundaries |
| Secrets | Managed secret storage; none in code, images or logs |
| Data protection | Encryption in transit and at rest; personal data minimised; GDPR lawful basis and retention respected |
| Logging | No secrets, card data or personal data in logs; log identifiers, outcomes and timings, not request or response bodies; retention stated |
| Payment card data | Card numbers and security codes never pass through, are stored in or are logged by our systems: use the payment provider's hosted fields or tokens, so PCI DSS scope stays minimal and is stated |
| Reliability | SLOs defined for user-facing paths; timeouts on remote calls |
| Recovery | Backups with tested restores; RPO/RTO stated |
| Observability | Structured logs, metrics, traces for new services |
| Deployability | Automated deployment with rollback |
| Compatibility | API and schema changes backward compatible or versioned |
