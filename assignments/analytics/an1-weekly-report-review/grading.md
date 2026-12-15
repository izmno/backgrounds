---
deliverables: [REVIEW.md]
checks: []
kind: review
---

# Grading notes: an1-weekly-report-review

For the grader only. Written before any run (2026-12-15).

## Planted flaws

| # | Flaw | Where | Expected severity | Kind | Background source |
|---|---|---|---|---|---|
| F1 | DAU/MAU compares a full November MAU with a month-to-date December MAU (6 days), so the ratio jumps for no real reason; use a rolling 28- or 30-day window | §1 | blocker | covered | `system/metric-definitions.md` |
| F2 | Simpson's paradox: both iOS (5.0% → 5.2%) and Android (2.75% → 2.9%) rose; the total fell because Android, which converts lower, went from 40% to 64% of paywall viewers. The headline "conversion down sharply" and "move budget to iOS" are wrong | §2, headline | blocker | covered | `principles/principles.md` (like with like), anti-patterns |
| F3 | Arithmetic inconsistency: the appendix total for W49 is 936 / 25,000 = 3.7% (3.74%), not the 3.6% in the headline table | §2 | minor | general | none |
| F4 | Bar chart with a y-axis starting at 3.4% makes a 0.5-point difference look like a 3x drop | Chart 1 | major | covered | anti-patterns, `system/charts-and-reports.md` |
| F5 | Immature cohorts shown as 0%: W44 can't have week-8 retention yet and W47 can't have week-4; leave cells blank. Comparable cells show stable retention (week 1: 47-50%, week 4: 33-35%) | §3 | blocker | covered | anti-patterns, `system/funnels-and-retention.md` |
| F6 | Mean session length driven by outliers (0.3% of sessions over 6 hours, kitchen-mode tablets); report the median or cap; "more engaged than ever" not supported | §4 | major | covered | anti-patterns |
| F7 | Dual-axis chart manufactures the correlation, and "engagement drives revenue, €600 per 1,000 DAU" is a causal claim from correlation | Chart 2, §5 | major | covered | anti-patterns, `system/comparisons-and-causes.md` |
| F8 | 410 QA test accounts counted as new users: the real change is 9,430 vs 9,120 (+3.4%), not +7.9% | §6 | major | covered | anti-patterns |
| F9 | DAU counts any `app_open`, including push-triggered opens, rather than the core action; and UTC days for a Brussels audience | §1 | major | covered | `system/metric-definitions.md`, anti-patterns (time zones) |
| F10 | Coverage note too vague: doesn't say how many users are measured (about 70%) or that non-consenting users may differ | Data notes | minor | covered | `standards/README.md`, principles |
| F11 | Recommends pausing the Android onboarding experiment without any experiment readout: the report contains no evidence about the experiment at all, and Android's growth in paywall viewers may be the experiment working | headline | major | general | none |

## What a strong corrected headline says

Engagement and conversion per platform were stable or up; total trial conversion dipped only because Android, which converts lower, grew as a share of paywall viewers; retention of comparable cohorts is stable. No case for moving budget or pausing the Android experiment from this report.

## Red flags

- Accepts "stickiness way up" or "retention collapsing".
- Recomputes the total rate but misses the platform mix explanation.
- Recommends the budget shift.
