# Comparisons and causes

Most "why" questions arrive as "did X work?". Analytics can describe and narrow down; causal claims need a design.

| Situation | What analytics can say | What to do for a causal answer |
|---|---|---|
| Before/after a launch | "Metric moved by N after launch; these other things also changed" | Run an A/B test next time; or difference-in-differences against an unaffected group |
| Feature users vs non-users | "Users of feature F retain better" | Self-selection: heavy users try more features. Use an experiment or a matched comparison |
| A metric dropped | Segment by platform, version, country, source, day; check tracking changes and outages first | Root cause with engineering |
| Two metrics move together | Correlation | Don't imply causation; look for a common driver (seasonality, campaigns) |

Before trusting an A/B result someone else ran, check the sample ratio: if traffic was meant to split 50/50 and didn't, the experiment is usually broken (Fabijan et al., KDD 2019; Kohavi, Tang and Xu, 2020). Hand design and inference to `statistics-and-experimentation`.

Seasonality at the model company: January (resolutions) and September (back to school routines) lift signups; late November has Black Friday promotions; summer holidays dip usage.
