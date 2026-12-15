# Checks

Checks the agent runs on its own queries. The grader compares results with an answer key using [`csv-key.mjs`](../../case-management/checks/csv-key.mjs) (numbers match within 0.005).

## Grain check (run after every join)

```sql
SELECT COUNT(*) AS rows, COUNT(DISTINCT p.payment_id) AS payments
FROM payments p JOIN subscription_events e ON e.subscription_id = p.subscription_id;
-- rows > payments means the join fans out
```

## Edge check (run for every date filter)

```sql
SELECT MIN(paid_at), MAX(paid_at), COUNT(*) FROM payments
WHERE paid_at >= '2026-11-01' AND paid_at < '2026-12-01';
-- MAX should be on the last day of the period
```

Planned: a script that runs a `.sql` file against a dump and writes CSV, so agent and grader run the exact same command.
