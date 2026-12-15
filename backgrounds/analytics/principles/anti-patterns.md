# Anti-patterns

| Rule | Why | Example | Date | Decided by |
|---|---|---|---|---|
| Never compare retention of cohorts that haven't had the same time to mature | Young cohorts look worse (or the curve looks cut off) only because time hasn't passed | Plotting week-8 retention for a cohort that is 3 weeks old as 0% | 2026-12-15 | v0 default |
| Never report an overall rate when the segment mix changed, without the segments | Simpson's paradox: the overall can move opposite to every segment | "Conversion fell" while iOS and Android both rose | 2026-12-15 | v0 default |
| Never use a mean for heavily skewed data without the median | A few extreme users dominate the mean | "Average session 41 minutes" driven by tablets left open | 2026-12-15 | v0 default |
| Never truncate the y-axis of a bar chart | Bar length encodes the value; a cut axis exaggerates differences | Bars from 3.5% to 4.2% drawn as if one is three times the other | 2026-12-15 | v0 default |
| Never use dual y-axes to suggest a relationship | The scales are arbitrary and the visual correlation is manufactured | Revenue and DAU on two axes that "move together" | 2026-12-15 | v0 default |
| Never count internal, test or bot accounts as users | Inflates and distorts, especially at small scale | Staff test accounts making up 3% of "new users" | 2026-12-15 | v0 default |
| Never present a before/after change as an effect of a launch without checking what else changed | Seasonality, campaigns and mix shifts produce changes too | Paywall redesign credited for a Black Friday spike | 2026-12-15 | v0 default |
| Never join event tables to user or order tables without checking for row multiplication | Fan-out duplicates inflate counts and sums | Revenue counted once per event instead of once per order | 2026-12-15 | v0 default |
| Never mix time zones in daily metrics | Days shift and weekday patterns blur | UTC days for a Belgian audience, so evening activity lands on the next day | 2026-12-15 | v0 default |
| Never present a number from a partial population as the whole | Consent and tracking limits remove users non-randomly | Funnel built only from users who accepted analytics, reported as "all users" | 2026-12-15 | v0 default |
