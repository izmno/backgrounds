# Adapter: Beancount

Plain-text double-entry accounting. Written against the Beancount v2/v3 language reference; the repository's own [`checks/ledger-check.mjs`](../checks/ledger-check.mjs) supports the subset below with no install. Checked 2026-12-15.

## Syntax the check supports

```beancount
2026-01-01 open Assets:550-Bank-KBC EUR          ; account must be opened before use
2026-11-03 * "Cloudhost" "Hosting October, invoice CH-2026-1043"
  Expenses:61-Hosting          800.00 EUR
  Assets:411-VAT-recoverable   168.00 EUR
  Assets:550-Bank-KBC         -968.00 EUR         ; one posting may omit its amount
2026-12-01 balance Assets:550-Bank-KBC 19103.50 EUR   ; checked at the START of 1 Dec
2026-12-31 close Assets:580-Transfers
```

- Account names start with `Assets`, `Liabilities`, `Equity`, `Income` or `Expenses`, then `:`-separated parts that start with a capital letter or digit. Belgian chart numbers work as a prefix (`Assets:550-Bank-KBC`).
- `*` marks a cleared transaction, `!` a flagged one that still needs attention.
- Comments start with `;`.

## Quirks

- **Balance assertions apply at the start of the day.** To assert a month-end balance, date it the first day of the next month.
- **Ordering within a file doesn't matter;** entries are sorted by date. Within a day, the check applies `open`, then `balance`, then transactions, then `close`.
- **Balance is per currency.** The check doesn't support prices or costs (`@`, `{}`); convert foreign-currency items to EUR in the narration and post in EUR.
- **`pad` is not supported, on purpose:** it creates a plug entry. If full Beancount is available (`bean-check`), it also catches what the subset ignores; use both.

## hledger differences (for when that adapter is written)

hledger's balance assertions (`= 19103.50 EUR` on a posting) apply after that posting, not at the start of a day; account directives are optional unless `--strict` is used. Don't mix the two syntaxes in one file.
