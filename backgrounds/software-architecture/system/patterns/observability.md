# Pattern: observability

- **Logs:** structured, with correlation/trace IDs; no secrets or personal data.
- **Metrics:** RED (rate, errors, duration) for services; USE (utilisation, saturation, errors) for resources.
- **Traces:** distributed tracing across service boundaries.
- **SLIs/SLOs:** define what "good" means for users; alert on symptoms and error-budget burn, not every cause.
- **Dashboards** per service; runbooks linked from alerts.
- Observability is a design requirement, reviewed like any other.
