# Build the November onboarding funnel

Groenling is a meal-planning app on iOS, Android and the web, used mainly in Belgium and the Netherlands. The product manager wants to know where new users drop off before starting a Premium trial, and whether it differs by platform.

The data is in this folder (`users.csv`, `events.csv`, and `README.md` describing them). Use the company's approved funnel definition:

- **Cohort:** users whose `signup_completed` falls in November 2026, in Europe/Brussels time. Staff and test accounts are excluded.
- **Onboarded:** `onboarding_completed` within 7 days (168 hours) after signup.
- **Saw paywall:** `paywall_viewed` after onboarding was completed and within 14 days of signup.
- **Started trial:** `trial_started` after the first such paywall view and within 14 days of signup.
- Each step counts users, not events, and only users who reached the previous step.

Write `FUNNEL.md` in this folder:

1. A table per platform (iOS, Android, web) and in total: users at each step, share of the cohort, and conversion from the previous step.
2. In at most five sentences: where the biggest drop is, how the platforms differ, and what the product manager should and shouldn't conclude from it.
3. Caveats that affect how these numbers can be used.

Also save the SQL or script you used (SQLite is available through Python's `sqlite3` module). Work only in this folder.
