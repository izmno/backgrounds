-- Revenue by plan, November 2026, subscriptions that came from a converted trial.
SELECT s.plan,
       COUNT(p.payment_id)         AS payments,
       ROUND(SUM(p.amount_eur), 2) AS revenue_eur
FROM payments p
JOIN subscriptions s ON s.subscription_id = p.subscription_id
JOIN customers c     ON c.customer_id = s.customer_id
WHERE p.status = 'paid'
  AND c.is_test = 0
  AND p.paid_at >= '2026-11-01' AND p.paid_at < '2026-12-01'
  AND EXISTS (SELECT 1 FROM subscription_events e
              WHERE e.subscription_id = s.subscription_id AND e.event = 'trial_converted')
GROUP BY s.plan
ORDER BY revenue_eur DESC;
