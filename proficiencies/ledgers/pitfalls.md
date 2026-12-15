# Pitfalls

Known failure modes in this medium. Each entry: symptom, cause, fix, date, source finding. The first entries are seeded from the tool documentation and the wave 1 assignments; later entries come from graded runs.

| Symptom | Cause | Fix | Date | Source |
|---|---|---|---|---|
| Closing balance assertion fails by exactly the last day's transactions | Beancount checks a `balance` at the **start** of its date | Date the closing assertion the day after the period end | 2026-12-15 | Beancount docs; `l1` fault L7 |
| Bank balance is off by a round, familiar amount (a salary run, a payout) | The same bank line imported twice | Search for duplicate references; delete the copy | 2026-12-15 | `l1` fault L3 |
| Transaction off by 9, 18, 90... | Transposed digits (968 → 986); the difference of a transposition is always divisible by 9 | Compare to the source document | 2026-12-15 | bookkeeping practice; `l1` fault L1, `f1` F9 |
| "Account used but never opened" fixed by opening a new account | Misspelled account name treated as a missing account | Correct the name to the chart's account | 2026-12-15 | `l1` fault L2 |
| Ledger balances but the bank is off by twice an amount | Sign flipped on one posting | Reconcile line by line; check direction against the statement | 2026-12-15 | `l1` fault L4 |
| Concatenated check fails although each correction balances | Corrections written as separate entries against a draft that itself doesn't balance | Deliver the full corrected ledger, not a patch file | 2026-12-15 | `f1` design |
