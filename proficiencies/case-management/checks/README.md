# Checks

Scripts the agent runs on its own output. The grader runs the same scripts.

| Script | What it checks | Used by |
|---|---|---|
| [`csv-key.mjs`](csv-key.mjs) | Compares a CSV with an answer key, row by `id`, column by column (case-insensitive; a key cell may accept several values with `\|`). Fails when a row is missing or a column scores below `--pass` | grade.mjs `csv-key` check (`c1`) |

```sh
node proficiencies/case-management/checks/csv-key.mjs triage.csv key.csv --columns category,priority --pass 0.85
```

Planned: a routing-rule coverage check (every category reaches a queue; no overlaps), a macro placeholder lint.
