# Charts, dashboards and reports

## Choosing a chart

| Question | Chart | Avoid |
|---|---|---|
| How does a value change over time? | Line chart, time on x | Bars for long daily series |
| How do categories compare? | Horizontal bars, sorted, axis from zero | Pie with more than 3 slices; 3D |
| How do parts make a whole? | Stacked bar (few parts) | Pie with many small slices |
| How does a cohort retain? | Retention curve per cohort, or a triangle table with immature cells blank | Averaging cohorts of different ages |
| Is there a relationship? | Scatter | Dual-axis line chart |

Position on a common scale is read most accurately, then length, then angle and area, then colour (Cleveland and McGill, 1984; replicated by Heer and Bostock, 2010).

## Rules

- Bars start at zero. Lines may not, but say so.
- Label directly where possible; avoid legends the reader must decode.
- Annotate events that explain changes (launches, campaigns, outages, tracking changes).
- Every dashboard tile links to its metric card.
- Colour is never the only carrier of meaning; use accessible palettes.

## Weekly report

Lead with what changed and whether it matters (compared with normal week-to-week noise), then the evidence, then caveats and data issues. Three to five numbers, not thirty.
