# Ledgers proficiency

Double-entry ledgers, journals and bank feeds: how to work well in this medium and how to check your own output before handing it in.

**Status: v0.** Seeded from tool documentation and the wave 1 financial-accounting assignments, with a dependency-free check script. The evidence gate (a tool-caused failure in at least two backgrounds) was waived for wave 1 because `financial-accounting` can't be graded without it; `financial-planning-and-analysis` and `tax` are the next users. Practices change only through graded findings.

- **Used by backgrounds:** `financial-accounting`, `financial-planning-and-analysis`, `tax`.
- **Roles reached:** 5.
- **Adapters:** [Beancount](adapters/beancount.md) (written); hledger, CSV bank exports and Peppol UBL invoices (planned).
- **Checks:** [`checks/ledger-check.mjs`](checks/ledger-check.mjs): transactions balance, accounts opened before use, balance assertions hold, suspense and transfer accounts end at zero.

A proficiency never holds discipline judgement: the background says what to make and why; this says how to make it well in the medium and how to check it. In a conflict, the background wins on content and the proficiency wins on mechanics.

| File | What it holds |
|---|---|
| [`practices.md`](practices.md) | Craft rules for writing and fixing ledgers |
| [`pitfalls.md`](pitfalls.md) | Known failure modes, with fixes |
| [`adapters/`](adapters/) | One file per tool: syntax, version, quirks |
| [`checks/`](checks/) | Scripts the agent and the grader run |
| [`examples/`](examples/) | Small good and bad entries, annotated |
| [`log/`](log/) | Findings routed here and what changed |

## Before you hand in

1. Run `node checks/ledger-check.mjs <file> --zero 499,580` (in this proficiency's folder) and fix every message, then run it again until it prints `OK`.
2. Reconcile the bank account to the statement line by line, not only the closing total.
3. Put a balance assertion for the bank's closing balance on the day **after** the period end.
4. Check that suspense (499) and internal transfer (580) accounts are zero, or explain each open item.
5. Read your diff: every change has a reason you can write in one line.
