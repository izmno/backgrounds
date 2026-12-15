# SPDX-License-Identifier: AGPL-3.0-or-later
# Regenerates this assignment's synthetic data. Run: python3 reference/generate.py
import os
# Generates the q1 SQL assignment: a small SQLite warehouse dump, a broken query, and the answer key.
import random, sqlite3, csv
random.seed(7)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PRICE = {"monthly": 5.99, "annual": 49.99, "family-annual": 79.99}
lines = ["-- Groenling warehouse extract (synthetic). Load with: sqlite3 warehouse.db < warehouse.sql",
"CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, country TEXT, platform TEXT, is_test INTEGER NOT NULL DEFAULT 0);",
"CREATE TABLE subscriptions (subscription_id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers, plan TEXT, started_at TEXT);",
"CREATE TABLE subscription_events (event_id INTEGER PRIMARY KEY, subscription_id INTEGER REFERENCES subscriptions, event TEXT, occurred_at TEXT);",
"CREATE TABLE payments (payment_id INTEGER PRIMARY KEY, subscription_id INTEGER REFERENCES subscriptions, paid_at TEXT, amount_eur REAL, status TEXT);",
"BEGIN;"]
sid = eid = pid = 0
for c in range(1, 401):
    test = 1 if c > 388 else 0
    lines.append(f"INSERT INTO customers VALUES ({c},'{random.choice(['BE','BE','BE','NL','NL','FR'])}','{random.choice(['ios','android','web'])}',{test});")
    sid += 1
    plan = random.choices(list(PRICE), [5, 3, 1])[0]
    trial = random.random() < 0.6
    d = random.randint(1, 30)
    lines.append(f"INSERT INTO subscriptions VALUES ({sid},{c},'{plan}','2026-11-{d:02d}');")
    evs = []
    if trial:
        evs += [("trial_started", f"2026-10-{random.randint(1,31):02d}"), ("trial_converted", f"2026-11-{d:02d}")]
    evs.append(("subscription_started", f"2026-11-{d:02d}"))
    for _ in range(random.choice([0, 0, 1, 2])):
        evs.append(("plan_viewed", f"2026-11-{random.randint(d,30):02d}"))
    for e, at in evs:
        eid += 1
        lines.append(f"INSERT INTO subscription_events VALUES ({eid},{sid},'{e}','{at} 1{random.randint(0,9)}:{random.randint(10,59)}:00');")
    pid += 1
    status = "refunded" if random.random() < 0.06 else "paid"
    hour = random.randint(0, 23)
    lines.append(f"INSERT INTO payments VALUES ({pid},{sid},'2026-11-{d:02d} {hour:02d}:{random.randint(10,59)}:00',{PRICE[plan]},'{status}');")
    if plan == "monthly" and d <= 15 and random.random() < 0.3:
        pass
lines.append("COMMIT;")
open(f"{out}/inputs/warehouse.sql", "w").write("\n".join(lines) + "\n")
broken = """-- Revenue by plan, November 2026, subscriptions that came from a converted trial.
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
"""
open(f"{out}/inputs/revenue_by_plan.sql", "w").write(broken)
fixed = """-- Revenue by plan, November 2026, subscriptions that came from a converted trial.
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
"""
open(f"{out}/reference/revenue_by_plan_fixed.sql", "w").write(fixed)
db = sqlite3.connect(":memory:")
db.executescript(open(f"{out}/inputs/warehouse.sql").read())
def run(q): return db.execute(q).fetchall()
good = run(fixed); bad = run(broken)
with open(f"{out}/reference/key.csv", "w", newline="") as f:
    w = csv.writer(f); w.writerow(["plan", "payments", "revenue_eur"]); w.writerows(good)
print("fixed", good); print("broken", bad)
# effect of each fault alone
print("total fixed", sum(r[2] for r in good), "broken", round(sum(r[2] for r in bad),2))
print("last day payments", run("select count(*), sum(amount_eur) from payments where paid_at >= '2026-11-30'"))
print("refunded", run("select count(*) from payments where status='refunded'"))
print("test", run("select count(*) from payments p join subscriptions s using(subscription_id) join customers c using(customer_id) where is_test=1"))
