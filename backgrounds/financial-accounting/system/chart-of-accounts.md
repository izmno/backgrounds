# Chart of accounts

Belgian companies keep their books on a chart of accounts that follows the **minimum standard chart of accounts** (*minimumindeling van een algemeen rekeningenstelsel* / *plan comptable minimum normalisé*, often MAR or PCMN) in content, presentation and numbering. It is an annex to the Royal Decree of 21 October 2018 implementing articles III.82 to III.95 of the Code of Economic Law. A company may add sub-accounts below the prescribed numbers, never renumber them. The annual accounts filed with the National Bank are built from these classes.

The summary below is written from public secondary sources and the structure of the annual accounts model; check the annex itself before relying on a specific number. Checked 2026-12-15.

## Classes

| Class | Holds | Side |
|---|---|---|
| 0 | Rights and commitments off the balance sheet (guarantees, leases, goods held for third parties) | Memo |
| 1 | Equity, provisions, deferred taxes, debts due after more than one year | Balance sheet, liabilities |
| 2 | Formation expenses, fixed assets (intangible, tangible, financial), receivables due after more than one year | Balance sheet, assets |
| 3 | Inventories and contracts in progress | Balance sheet, assets |
| 4 | Receivables and debts due within one year, and accruals | Balance sheet, both |
| 5 | Investments and cash | Balance sheet, assets |
| 6 | Charges (expenses) | Income statement |
| 7 | Income | Income statement |

## Accounts a consumer app company uses most

| Account | Name | Use at the model company |
|---|---|---|
| 100 | Subscribed capital | Share capital of the BV/SRL |
| 140 | Profit carried forward | |
| 21 | Intangible fixed assets | Capitalised development costs, only if the policy allows it and the criteria are met |
| 2400 | Furniture and office equipment | Laptops above the capitalisation threshold |
| 2409 | Depreciation on 2400 | |
| 400 | Trade receivables (customers) | B2B invoices to brands and retailers; amounts due from app stores |
| 411 | VAT recoverable | Input VAT on purchases |
| 416 | Other receivables | Payment processor balances not yet paid out |
| 440 | Trade payables (suppliers) | |
| 444 | Invoices to receive | Costs incurred before the invoice arrives |
| 451 | VAT payable | Output VAT on sales |
| 4512 / 4112 | VAT current account | Balance with the VAT administration after the periodic return |
| 453 | Withholding taxes payable | Professional withholding tax on salaries |
| 454 | National Social Security Office (RSZ/ONSS) | Employer and employee social security |
| 455 | Remuneration payable | Net salaries due |
| 456 | Holiday pay provision | |
| 490 | Deferred charges | Costs paid in advance (annual software licences) |
| 491 | Accrued income | Income earned, not yet invoiced |
| 492 | Accrued charges | Costs incurred, not yet invoiced or paid (often used with 444) |
| 493 | Deferred income | Subscription and sponsorship income invoiced or received in advance |
| 499 | Suspense account | Items to clear before the close; must be zero at period end |
| 550 | Bank current accounts | One sub-account per bank account |
| 580 | Internal transfers | Money in transit between own accounts; zero when both sides are booked |
| 60 | Goods for resale, raw materials | Rare for an app company |
| 61 | Services and other goods | Hosting, software, agencies, rent, fees, app store commission if booked gross |
| 62 | Remuneration and social security | Salaries, employer social security |
| 630 | Depreciation | |
| 64 | Other operating charges | Taxes other than income tax, write-downs |
| 65 | Financial charges | Bank fees, interest, exchange losses |
| 67 | Income taxes | |
| 70 | Turnover | Subscriptions, sponsorship, app store proceeds |
| 74 | Other operating income | Grants, recharges |
| 75 | Financial income | Interest, exchange gains |

## Rules for choosing an account

- **Use the most specific account that exists.** A cost with no obvious home goes to a clearly named 61 sub-account, never to 499.
- **One account per counterparty type, sub-accounts per counterparty in the sub-ledger.** Customers live under 400 with a customer sub-ledger, suppliers under 440.
- **Within one year vs after one year** is a classification the annual accounts need: a loan repayable over three years splits into 17 (after one year) and 42 (the part due within a year).
- **Accruals (490-493) must be reversed or released** in the period they relate to. Keep a schedule for each.
- **Clearing accounts (499, 580) must be zero** at every month end.
