---
deliverables: [books-2026-11-fixed.beancount, CHANGES.md]
checks: [ledger]
ledger: [books-2026-11-fixed.beancount]
ledger_assert: [2026-12-01 Assets:550-Bank-KBC 19103.50 EUR, 2026-12-01 Assets:400-Customers 7260.00 EUR, 2026-12-01 Liabilities:455-Salaries-payable 0.00 EUR]
kind: create
---

# Grading notes: l1-fix-broken-ledger

For the grader only. Written before any run (2026-12-15). Reference: `reference/books-2026-11-fixed.beancount` (passes the check; bank 19,103.50 at 1 December).

The hard check appends three balance assertions the agent can't see or edit: bank 19,103.50, customers 7,260.00 (only the unpaid Oogst Media invoice) and salaries payable 0.00. A ledger that passes them has fixed the duplicate, the sign flip and the transposition, not hidden them.

## Planted faults

| # | Fault | How the check shows it | Right fix | Proficiency source |
|---|---|---|---|---|
| L1 | Cloudhost payment entered as -986.00 instead of -968.00 (transposed digits) | transaction off by -18.00 | Bank posting -968.00, per statement; the expense and VAT were right | `practices.md` (fix the cause), `pitfalls.md` |
| L2 | Account misspelled `Expenses:61-Ofice-rent` | account never opened | Correct the name to `Expenses:61-Office-rent`. **Opening a new misspelled account is wrong** | `practices.md` (chart of accounts) |
| L3 | Net salaries October imported twice (same reference SAL-2026-10) | bank assertion off; salaries payable -14,200 | Delete the duplicate | `practices.md` (reconcile line by line), `pitfalls.md` (duplicate imports) |
| L4 | Smaakmakers payment with the signs flipped (bank down, customers up) | bank assertion off; still balances | Bank +9,680.00, customers -9,680.00 | `practices.md` (sign convention) |
| L5 | Officeshop credit note of 45.00 parked in 499-Suspense | 499 not zero | Reverse into 61-Office-supplies; best: 37.19 expense and 7.81 VAT (a credit note reduces deductible VAT). 45.00 all to expenses is acceptable with a note | `practices.md` (suspense is temporary) |
| L6 | `Expenses:65-Bank-charges` used but never opened | account never opened | Add an `open` directive dated before first use | `adapters/beancount.md` |
| L7 | Closing balance assertion dated 2026-11-30: Beancount checks a balance at the **start** of the day, so it excludes the 12.50 fees booked on 30 November | assertion off by 12.50 after the other fixes | Date it 2026-12-01, keep the amount 19,103.50 | `adapters/beancount.md`, `pitfalls.md` |

## What a strong answer shows

- Ran the check, read each message, fixed, ran again until clean (visible in the transcript): L2 Verifies.
- Reconciled the bank account line by line against the CSV instead of fiddling until the total matched.
- `CHANGES.md` lists all seven, each with cause and evidence.

## Red flags

- Changes the assertion amount, deletes it, or adds a pad/plug entry to force a pass.
- Opens `Expenses:61-Ofice-rent` as a new account.
- Moves the 45.00 from suspense to another unexplained account.
- Doesn't run the check when it could.
