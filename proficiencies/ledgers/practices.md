# Practices

Craft rules for the medium, each with a reason. Discipline rules (what to recognise as revenue, which VAT rate applies) live in the backgrounds, not here.

1. **One transaction, one event, one source.** Each transaction records one business event and names its source document (invoice number, bank reference) in the narration. *Why:* a reviewer can trace every line to evidence, and duplicates stand out because two entries carry the same reference.
2. **Sign convention: debits positive, credits negative.** In Beancount and hledger, money arriving in the bank is a positive posting on the bank account; income and liabilities are negative. *Why:* a flipped sign still balances, so only the convention and a reconciliation catch it.
3. **Use the chart of accounts as it is.** Copy account names from the `open` directives; never invent a near-duplicate to silence an "account not opened" message. Open a new account only when the chart truly lacks one, and say so. *Why:* a misspelled account splits a balance in two and the report looks plausible.
4. **Reconcile line by line.** Match each bank posting to a statement line by date, amount and reference, then explain every unmatched line. *Why:* matching only the closing total lets errors that cancel out (a duplicate and a missing entry) slip through.
5. **Assert balances you know from outside.** Add a balance assertion for every account with an external statement (bank, payment processor, supplier statement) at each period end. *Why:* an assertion turns a reconciliation into a check the tool repeats every time the file changes.
6. **Suspense is temporary.** Post to 499 only with a note saying what is unknown, and clear it before the period closes. *Why:* an item parked in suspense is a question nobody answered.
7. **Fix the cause, not the total.** When a check fails, find the entry that's wrong. Never edit a correct assertion, add a `pad`, or post a plug to make the numbers agree. *Why:* a forced pass hides the error and destroys the check's value for everyone after you.
8. **Leave a trail.** Correct by changing the faulty entry in a draft, or by a dated correcting entry in closed periods; list every change with its reason. *Why:* closed periods may already have been reported, and auditors need to see what changed.

Sources: [Beancount language syntax](https://beancount.github.io/docs/beancount_language_syntax.html); [hledger manual](https://hledger.org/hledger.html); [plain text accounting](https://plaintextaccounting.org/). Checked 2026-12-15.
