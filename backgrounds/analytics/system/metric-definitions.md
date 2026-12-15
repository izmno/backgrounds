# Metric definitions

Every metric gets a card with these fields. A metric without a card isn't official, whatever the dashboard says.

| Field | What to write | Example (weekly active households) |
|---|---|---|
| Name and one-line meaning | In the reader's words | Households that used the app for planning in a week |
| Decision it serves | Why it exists | Is the core habit growing? |
| Numerator | Exactly what is counted | Distinct household ids with at least one `plan_item_added` or `list_item_checked` event |
| Denominator | For rates only | — |
| Population and exclusions | Who is in, who is out | Excludes internal and test accounts (`is_internal = true`), households created in the last 24 hours |
| Window | Calendar or rolling; length | ISO week, Monday to Sunday |
| Time zone | Whose days | Europe/Brussels |
| Identity | User, device, household; how merged | Household id; devices merged by login |
| Source | Tables and events, with the tracking plan version | `events`, tracking plan v12 |
| Coverage caveat | Who can't be seen | Only users who allowed analytics; about 70% of new users |
| Owner and version | Who approves changes | Analytics lead, v2, 2026-11 |

## Rules

- **Prefer counts of people over counts of events** for anything about users. Events are evidence, people are the unit.
- **Active means doing the core thing,** not opening the app. An app open caused by a push notification isn't engagement.
- **Rolling vs calendar windows give different numbers;** say which. DAU/MAU with a calendar month mixes months of different lengths.
- **Rates need the right denominator:** paywall conversion is over users who saw the paywall, not all users.
- **Version definitions.** When a definition changes, keep the old series or restate history; never splice silently.
