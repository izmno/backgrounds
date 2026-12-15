# Funnels, cohorts and retention

## Funnels

- **Define the steps as events with an order and a time limit** (for example, onboarding completed within 7 days of install).
- **Count people, not events,** at each step: a user who views the paywall five times counts once.
- **Closed vs open funnels:** a closed funnel only counts users who entered at step 1; say which.
- **Segment** by platform, acquisition source and country before concluding anything, and show the mix.

## Cohorts and retention

- **Cohort by the event that starts the relationship** (signup, first plan, first payment), in the analytics time zone.
- **Retention at day or week N** = users of the cohort active in period N ÷ cohort size. Classic (active exactly in period N) and rolling or unbounded (active in N or later) give different curves; say which.
- **Only report periods a cohort has fully lived through.** A cohort that started three weeks ago has no week-8 value: leave it blank, don't show zero.
- **Subscription retention is separate from usage retention:** paying users can churn from billing while still active, and vice versa.
- **Small cohorts are noisy:** show n with every rate.

## Common checks before publishing

1. Do the cohort sizes add up to the total signups for the period?
2. Is the step-1 count of the funnel equal to the population you meant?
3. Is any rate above 100% or a step larger than the one before? (Usually a fan-out join or a missing time limit.)
4. Are internal and test accounts excluded?
5. Do the numbers match last week's published values for periods that shouldn't have changed?
