# Examples

Small good and bad entries, annotated.

## A credit note, parked vs booked

Bad: the refund is parked with no explanation, and stays there at month end.

```beancount
2026-11-24 * "Officeshop" "Unidentified receipt"
  Assets:550-Bank-KBC        45.00 EUR
  Assets:499-Suspense       -45.00 EUR
```

Good: the bank reference matches the supplier's credit note, so it reverses part of the original purchase, VAT included.

```beancount
2026-11-24 * "Officeshop" "Credit note OS-CN-2207 on invoice OS-88412"
  Assets:550-Bank-KBC               45.00 EUR
  Expenses:61-Office-supplies      -37.19 EUR
  Assets:411-VAT-recoverable        -7.81 EUR
```

## A month-end assertion

Bad: dated on the last day, so the fees booked that day aren't included and the assertion fails.

```beancount
2026-11-30 balance Assets:550-Bank-KBC 19103.50 EUR
```

Good:

```beancount
2026-12-01 balance Assets:550-Bank-KBC 19103.50 EUR
```
