# Checks

Scripts the agent runs on its own output. The grader runs the same scripts.

| Script | What it checks | Used by |
|---|---|---|
| [`ledger-check.mjs`](ledger-check.mjs) | Every transaction balances per currency; accounts opened before use and not used after closing; balance assertions hold (start of day); accounts passed to `--zero` end at zero. `--trial-balance` prints closing balances | grade.mjs `ledger` check (`f1`, `l1`) |

```sh
node proficiencies/ledgers/checks/ledger-check.mjs books.beancount --zero 499,580
```

The grader also appends the balance assertions in an assignment's `ledger_assert:` list, which the agent doesn't see, so a ledger can't pass by editing its own assertions.

Planned: entries match the chart of accounts (no account outside the minimum chart's classes), period cut-off (no transaction dated outside the period without a flag).
