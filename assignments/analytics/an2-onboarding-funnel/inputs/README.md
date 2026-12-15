# Data export, 16 December 2026 00:00 UTC

- `users.csv`: one row per account. `is_internal` marks staff and test accounts.
- `events.csv`: one row per tracked event, timestamp in UTC. Only users who allowed analytics are in the export (about 70% of new users). Events can arrive twice when the app retries a send.

Events: `signup_completed`, `onboarding_completed`, `paywall_viewed`, `trial_started`.
