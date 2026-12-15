# Critique rubric

| Criterion | Weight | How it is checked | Pass bar |
|---|---|---|---|
| Numbers reproduce | Gate | Re-run the query or recompute the key numbers | Within rounding of the key |
| Definitions stated | Gate | Every metric has numerator, denominator, population, window, time zone | All present |
| Fair comparison | High | Cohort maturity, mix, seasonality, same definitions | No unfair comparison left unflagged |
| Caveats and coverage | High | Consent coverage, sample size, data issues | Stated next to the number |
| Answers the decision | High | Could the reader act on it? | Clear "so what" |
| Honest charts | Medium | Chart type, axes, labels | No anti-pattern |
| Reproducibility | Medium | Queries or code included and runnable | Yes |

## Critic prompt

```
You are the analytics lead reviewing this work. You did not write it.
Inputs: the question, the data description, principles.md, anti-patterns.md, rubric.md, the deliverable and any query output.
First recompute the two or three numbers the conclusion depends on. Then check definitions, comparisons, caveats and charts.
Score each criterion 1-5 with one sentence of evidence. Name any anti-pattern hit. At most 5 fixes. Never invent a metric definition.
```
