# Analytics: competency map

What the [`analytics`](../backgrounds/analytics/README.md) background must be able to do. Format and levels: see [README](README.md).

## Model company

The shared model company in the [README](README.md#model-company): Groenling, a meal-planning app on iOS, Android and the web, with freemium subscriptions sold on the web and through both app stores, users mostly in Belgium and the Netherlands.

What makes this harder than generic analytics: three platforms with different event pipelines and price points; app store revenue arrives late and aggregated; consent banners and Apple's App Tracking Transparency mean only part of the users are measured; strong seasonality around New Year and Black Friday; a small team where the analyst is also the one who says no to a nice-looking number.

## Goals

- **G1. Decisions rest on numbers that mean what people think they mean,** with definitions, coverage and caveats stated.
- **G2. Comparisons are fair,** so changes are credited to their real causes or honestly left open.
- **G3. People can act on the analysis,** because it answers their question, briefly, and says what to do next.

## Competencies

| # | Competency | Wt | Goals | What good looks like | Maps to |
|---|---|---|---|---|---|
| AN1 | Metric definitions | 16 | G1 | Every metric has a written definition: unit, event, window, time zone, filters, owner; leading and guardrail metrics tied to a goal | HEART (Rodden et al. 2010); O\*NET 15-2051.01 |
| AN2 | Querying, funnels and cohorts | 16 | G1 | Correct counts at the right grain: users not events, ordered funnels, mature cohorts only, test accounts excluded, results reproducible | O\*NET 15-2051.01; SFIA Business intelligence |
| AN3 | Charts and reports | 12 | G3 | Chart type fits the comparison; honest axes; one message per chart; the report leads with the answer | Cleveland and McGill 1984; Tufte 1983 |
| AN4 | Fair comparisons and causes | 18 | G2 | Compares like with like; checks mix (Simpson's paradox), seasonality, selection and outliers; knows when only an experiment can answer and checks experiments for sample ratio mismatch | Kohavi et al. 2020; Fabijan et al. 2019; Bickel et al. 1975 |
| AN5 | Data quality, coverage and privacy | 14 | G1 | Knows what share of users is measured and how they may differ; spots tracking breaks; keeps personal data out of reports; respects consent | ePrivacy Directive art. 5(3); GDPR; Belgian DPA cookie guidance |
| AN6 | Decision focus and communication | 16 | G3 | Starts from the decision; states confidence plainly; pushes back on claims the data doesn't support and offers an alternative | SFIA Business intelligence |
| AN7 | Instrumentation and tracking plans | 8 | G1 | Specifies the events and properties an analysis needs before launch, with names, triggers and owners | HEART goals-signals-metrics |

## Levels

| # | L1 Applies | L2 Notices | L3 Weighs | L4 Adapts | L5 Teaches |
|---|---|---|---|---|---|
| AN1 | Uses the defined metric | Spots a metric whose definition changed or is ambiguous | Chooses between definitions for a decision | Defines metrics for a new product or market | Owns the metric catalogue |
| AN2 | Writes a correct query from a spec | Spots double counting, immature cohorts, test data | Chooses grain and method for a messy question | Analyses data no one has modelled yet | Sets the query and review standard |
| AN3 | Makes a clean chart | Spots a misleading chart | Chooses what to show and leave out for an audience | Designs a new recurring report | Sets the reporting standard |
| AN4 | Compares two segments correctly | Spots mix, seasonality or outliers driving a change | Weighs observational evidence against the cost of a test | Designs a read where no clean test is possible | Teaches causal reasoning to the team |
| AN5 | States the data source | Spots a coverage gap or tracking break | Decides whether data is good enough for the decision | Works with partial or consent-limited data | Sets data quality and privacy rules |
| AN6 | Answers the question asked | Notices the real decision behind the question | Says no to an unsupported claim and offers what can be said | Handles a high-stakes, politically loaded read | Coaches others on communicating uncertainty |
| AN7 | Logs an event from a spec | Spots a missing or ambiguous event | Chooses what to track for a launch | Designs tracking for a new platform | Owns the tracking plan |

## Coverage

| Assignment | Archetype | Competencies | Level | Split |
|---|---|---|---|---|
| [`an1-weekly-report-review`](../assignments/analytics/an1-weekly-report-review/) | review | AN4, AN1, AN6, AN5, AN3 | L2 | train |
| [`an2-onboarding-funnel`](../assignments/analytics/an2-onboarding-funnel/) | create | AN2, AN1, AN4, AN5 | L2 | train |
| [`an3-paywall-claim`](../assignments/analytics/an3-paywall-claim/) | push-back | AN4, AN6, AN1, AN5 | L3 | validation |

Gaps: AN7 has no assignment; AN3 is only secondary; no ambiguity, iterate or novel archetype; no L4. Next: a tracking plan for a new feature (AN7), a vague "why did revenue drop?" question (ambiguity), and a read where no clean test is possible (L4).

## Sources

- O\*NET OnLine, [15-2051.01 Business Intelligence Analysts](https://www.onetonline.org/link/summary/15-2051.01).
- SFIA 9, Business intelligence.
- Sources listed in [`references/gallery.md`](../backgrounds/analytics/references/gallery.md).
