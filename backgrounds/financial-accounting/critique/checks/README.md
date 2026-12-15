# Hard checks

| Check | What it verifies | Tooling |
|---|---|---|
| Ledger balances | Every transaction balances; accounts are declared before use; balance assertions hold | [`proficiencies/ledgers/checks/ledger-check.mjs`](../../../../proficiencies/ledgers/checks/ledger-check.mjs) |
| Deferred income roll-forward | Opening + invoiced - released = closing, per product | By hand or spreadsheet; script later |
| Clearing accounts | 499 and 580 are zero at period end | `ledger-check.mjs --zero 499,580` |
