# Pattern: security

- **Threat model** at trust boundaries (e.g. STRIDE: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege).
- **Least privilege** for users, services and credentials.
- **Authentication and authorisation** enforced server-side at every boundary; zero trust between services where appropriate.
- **Data protection:** encrypt in transit and at rest; minimise personal data; respect retention rules.
- **Secrets** in a secrets manager, rotated; never in code.
- **Input validation** at boundaries; output encoding.
- **Supply chain:** pinned dependencies, vulnerability scanning, signed artefacts where possible.
- **Audit logs** for sensitive actions.
