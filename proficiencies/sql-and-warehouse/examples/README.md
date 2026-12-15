# Examples

## Filtering on a one-to-many table

Bad: one row per matching event, so payments are counted once per event.

```sql
SELECT s.plan, SUM(p.amount_eur)
FROM payments p
JOIN subscriptions s ON s.subscription_id = p.subscription_id
JOIN subscription_events e ON e.subscription_id = s.subscription_id
WHERE e.event IN ('trial_started', 'trial_converted')
GROUP BY s.plan;
```

Good: one row per payment.

```sql
SELECT s.plan, SUM(p.amount_eur)
FROM payments p
JOIN subscriptions s ON s.subscription_id = p.subscription_id
WHERE EXISTS (SELECT 1 FROM subscription_events e
              WHERE e.subscription_id = s.subscription_id AND e.event = 'trial_converted')
GROUP BY s.plan;
```
