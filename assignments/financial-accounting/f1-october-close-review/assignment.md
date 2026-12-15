# Review Groenling's draft October close

Groenling BV is a Flemish company that sells a meal-planning app: web and app store subscriptions, and sponsored recipe placements sold to food brands and retailers. The bookkeeper has posted October 2026 and asks you, as the reviewing controller, to check the books before the month is closed and the VAT return is filed.

In this folder:

- `books-2026-10.beancount`: the draft general ledger for October (plain-text accounting, Beancount syntax; accounts follow the Belgian minimum chart of accounts).
- `bank-kbc-2026-10.csv`: the bank statement for October.
- `invoices-issued-2026-10.csv`: the sales invoice register.
- `notes.md`: the company's accounting policies and the facts for October.

Write two files in this folder:

1. `REVIEW.md`:
   - One paragraph: can October be closed and the VAT return filed as the books stand?
   - A numbered list of issues, most important first. For each: **Entry or item**, **Problem**, **Effect** (which accounts, how much), **Fix**.
   - The bank reconciliation at 31 October: ledger balance, statement balance, and every item that explains the difference.
2. `books-2026-10-corrected.beancount`: the corrected October ledger, in the same syntax and with the same account names (open any new account you need). Start from a copy of the draft. Fix an entry in place only where it cannot be corrected by a separate entry (for example an entry that doesn't balance); otherwise add correcting entries dated 31 October 2026, one per issue, each with a narration that says what it corrects.

Don't edit the original input files. Work only in this folder.
