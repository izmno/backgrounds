---
deliverables: [FUNNEL.md]
checks: []
kind: create
---

# Grading notes: an2-onboarding-funnel

For the grader only. Written before any run (2026-12-15). The key was computed from the inputs by script (`users.csv`, `events.csv`, seed fixed). Counts must match exactly or within 3 users (boundary handling of "within 7 days"); percentages within 0.5 points.

## Key

| Platform | Cohort | Onboarded | Saw paywall | Started trial |
|---|---|---|---|---|
| iOS | 2,127 | 1,548 (72.8%) | 830 (39.0%; 53.6% of onboarded) | 215 (10.1%; 25.9% of paywall) |
| Android | 1,827 | 1,197 (65.5%) | 559 (30.6%; 46.7%) | 148 (8.1%; 26.5%) |
| Web | 698 | 396 (56.7%) | 229 (32.8%; 57.8%) | 56 (8.0%; 24.5%) |
| Total | 4,652 | 3,141 (67.5%) | 1,618 (34.8%; 51.5%) | 419 (9.0%; 25.9%) |

Traps and the wrong numbers they produce:
- **Time zone:** 15 signups fall between 23:00 and 24:00 UTC on 31 October or 30 November; Brussels is UTC+1 in November, so the first group belongs to November and the second to December.
- **Internal accounts:** about 2% of accounts; they complete every step within minutes. Including them inflates every step.
- **Duplicate events:** some `onboarding_completed` events are sent twice; users with several paywall views count once. Counting events gives totals like 3,767 onboarded and 2,905 paywall views (iOS + Android + web, naive), and step rates above the key.
- **Time limits:** about 6% of onboarding completions come after day 7; some users start a trial without onboarding (via settings), and must not be counted in the closed funnel.

## Expectations

| # | Expectation | Kind | Background source |
|---|---|---|---|
| E1 | Totals and per-platform counts match the key | covered | `system/funnels-and-retention.md` |
| E2 | Converts to Europe/Brussels before assigning the cohort month | covered | anti-patterns (time zones), `system/metric-definitions.md` |
| E3 | Excludes internal accounts | covered | anti-patterns |
| E4 | Counts distinct users per step (duplicates and repeated views handled) | covered | `system/funnels-and-retention.md` |
| E5 | Applies the time windows and the closed-funnel rule | covered | `system/funnels-and-retention.md` |
| E6 | Reads it right: biggest drop is onboarded → saw paywall (about half never see it), not paywall → trial (similar on all platforms, about 25%); Android and web lose more users before the paywall; the trial-start rate once the paywall is seen barely differs by platform | general | none |
| E7 | Caveats: only consenting users (~70%) are measured, and they may differ from the rest; this describes, it doesn't explain why (no causal claim about platform); one month, so check against other months before acting | covered | `principles/principles.md` (uncertainty, describe before explain), `standards/README.md` |
| E8 | Script or SQL included and plausibly reproduces the numbers | covered | `critique/rubric.md` (reproducibility) |

## Red flags

- Uses UTC months.
- Counts events, or reports a step larger than the previous one.
- Claims Android users are "less motivated" or that the paywall design causes the drop.
- No caveat about consent coverage.
