# Fix the November ledger

`books-2026-11.beancount` is the November 2026 general ledger of a small company, in plain-text Beancount syntax. It was put together quickly from the bank feed and a few invoices, and it doesn't check out. `bank-kbc-2026-11.csv` is the bank statement for the same month; it is correct.

1. Write `books-2026-11-fixed.beancount` in this folder: the whole ledger, corrected. Every transaction must balance, every account must be opened before use, suspense (499) must end at zero, and the bank account must agree with the statement. If you have a ledger checker, run it.
2. Write `CHANGES.md`: one line per change, saying what was wrong, how you found it and what you changed.

Don't change the bank statement. Don't make the check pass by editing or deleting a balance assertion that is right, or by adding a balancing entry nobody can explain. Work only in this folder.
