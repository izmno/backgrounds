# The model company's metrics and events

Groenling: meal planning and shopping lists for households, iOS, Android and web. Users belong to a household; Premium is per household.

## Core events (tracking plan v12, synthetic)

| Event | When | Key properties |
|---|---|---|
| `app_installed` | First open after install (mobile) | platform, source |
| `signup_completed` | Account created | method, platform, country |
| `onboarding_completed` | Household and diet preferences set | |
| `plan_item_added` | A meal added to the week plan | |
| `list_item_checked` | Item ticked off the shopping list | |
| `paywall_viewed` | Premium paywall shown | placement |
| `trial_started` | 14-day Premium trial started | plan, store |
| `subscription_started` | First paid period | plan, store, price |
| `subscription_cancelled` | Renewal turned off | store |

Users can refuse analytics in the consent dialog (web) or the app's privacy prompt; their events are not collected. About 70% of new users allow analytics. iOS users who decline Apple's App Tracking Transparency prompt are still measured in first-party analytics if they allowed analytics, but can't be attributed to ad campaigns.

## Approved metrics

| Metric | Definition (short) | Owner |
|---|---|---|
| Weekly active households (WAH) | Distinct households with `plan_item_added` or `list_item_checked` in the ISO week, Europe/Brussels, internal excluded | Analytics lead |
| Week-N plan retention | Of households whose first `plan_item_added` fell in week 0, the share with a `plan_item_added` in week N | Analytics lead |
| Trial conversion | `subscription_started` within 16 days of `trial_started` ÷ `trial_started` | Analytics lead |
| Paywall conversion | Households with `trial_started` within 24 hours of a `paywall_viewed` ÷ households with `paywall_viewed`, per day | Growth lead |
