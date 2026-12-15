-- Revenue by plan, November 2026, subscriptions that came from a converted trial.
-- Used in the monthly board pack. Written by the growth team.
SELECT s.plan,
       COUNT(p.payment_id)      AS payments,
       ROUND(SUM(p.amount_eur), 2) AS revenue_eur
FROM payments p
JOIN subscriptions s        ON s.subscription_id = p.subscription_id
JOIN subscription_events e  ON e.subscription_id = s.subscription_id
JOIN customers c            ON c.customer_id = s.customer_id
WHERE e.event IN ('trial_started', 'trial_converted')
  AND p.paid_at >= '2026-11-01' AND p.paid_at <= '2026-11-30'
GROUP BY s.plan
ORDER BY revenue_eur DESC;
