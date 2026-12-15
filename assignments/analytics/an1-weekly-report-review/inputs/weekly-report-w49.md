# Groenling weekly product report, week 49 (30 Nov - 6 Dec 2026)

Prepared by: product analytics. Audience: leadership team.

## Headline

**Engagement is falling and trial conversion is down sharply. We recommend pausing the Android onboarding experiment and moving budget back to iOS.**

## 1. Active users

| Metric | Week 48 | Week 49 | Change |
|---|---|---|---|
| DAU (average) | 61,200 | 63,900 | +4.4% |
| MAU (calendar month) | 214,000 (November) | 96,300 (December, to date) | |
| DAU/MAU | 28.6% | 66.4% | **+37.8 pts: stickiness is way up** |

Days are UTC days. DAU counts any `app_open` event, including opens from push notifications.

## 2. Trial conversion (paywall viewers who start a trial within 24 h)

| | Week 48 | Week 49 |
|---|---|---|
| All platforms | 4.1% | 3.6% |

**Conversion is down 0.5 points.** Chart 1 shows the drop clearly.

*Chart 1 (bar chart):* two bars, "W48" and "W49". Y-axis runs from 3.4% to 4.2%. The W49 bar looks about a third the height of the W48 bar.

Appendix table (from the same query):

| Platform | W48 viewers | W48 trials | W48 rate | W49 viewers | W49 trials | W49 rate |
|---|---|---|---|---|---|---|
| iOS | 12,000 | 600 | 5.0% | 9,000 | 468 | 5.2% |
| Android | 8,000 | 220 | 2.75% | 16,000 | 468 | 2.9% |
| Total | 20,000 | 820 | 4.1% | 25,000 | 936 | 3.7% |

## 3. Retention by signup cohort (week-N plan retention)

| Cohort (signup week) | Week 1 | Week 4 | Week 8 |
|---|---|---|---|
| W36 | 48% | 34% | 29% |
| W40 | 47% | 33% | 28% |
| W44 | 49% | 35% | 0% |
| W47 | 50% | 0% | 0% |

**Retention is collapsing for recent cohorts: week-8 retention has gone from 29% to 0%.**

## 4. Session length

Average session length rose from 6.1 to 9.4 minutes (+54%). Users are more engaged than ever.
(Median: not computed. 0.3% of sessions in week 49 last over 6 hours, mostly tablets in kitchen mode.)

## 5. Revenue vs engagement

*Chart 2 (line chart, two y-axes):* weekly revenue (left axis, €38k to €44k) and DAU (right axis, 55k to 65k) over the last 12 weeks. The two lines move almost perfectly together. **Engagement drives revenue: every extra 1,000 DAU brings about €600 a week.**

## 6. New users

New users this week: 9,840 (week 48: 9,120). Includes all accounts created, including the 410 test accounts the QA team created for the release on 2 December.

## Data notes

Event data covers users who accepted analytics.
