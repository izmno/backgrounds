# Revenue

The model company earns money three ways. Each needs its own pattern. Belgian accounting law has no detailed revenue standard like IFRS 15: it requires accrual accounting, prudence and a faithful view, and the Commission for Accounting Standards (CBN/CNC) issues opinions on specific questions. IFRS 15's five-step model is a useful reference for thinking about subscriptions and bundles, not a rule a Belgian company must follow in its statutory accounts. Checked 2026-12-15.

## 1. Web subscriptions (sold directly)

The company is the seller to the consumer: it charges Belgian VAT (or the consumer's country's VAT through the One-Stop Shop when selling to consumers elsewhere in the EU), and it owns the refund.

- **Monthly plan:** earned over the month. A plan bought on the 20th straddles two months; for monthly plans the difference is usually immaterial and many companies recognise on billing. Write the policy down.
- **Annual plan:** invoiced or paid up front, earned evenly over twelve months. At each month end the unearned part sits in **493 deferred income**.
- **Refunds:** reverse the income (and the deferred part) and the output VAT. They are not an expense.
- **Payment processor fees:** a cost (61 or 65), booked gross; the payout is net.

Entry for a €44.99 annual plan (VAT 21% included) bought 10 December, December close:

```
10 Dec   416 Processor receivable        44.99
            451 VAT payable                     7.81
            493 Deferred income                37.18
31 Dec   493 Deferred income              2.24      (37.18 × 22/365)
            700 Turnover - subscriptions        2.24
```

A simpler monthly convention (half a month in the month of sale, or whole months from the next month) is acceptable if applied consistently and the effect is immaterial.

## 2. App store subscriptions (Apple, Google)

Under EU VAT rules, an app store that authorises the charge to the customer or sets the general terms of the supply is deemed to act in its own name: it is treated as buying the service from the developer and selling it to the consumer (Article 9a of Implementing Regulation 282/2011, upheld by the Court of Justice in *Fenix International*, C-695/20, 2023). The consequences for the developer:

- **The customer is the app store, not the consumer.** The developer's supply is a B2B electronic service to the store's selling entity. When that entity is established in another member state (for EU storefronts this is typically a company in Ireland or another member state; check the store's agreement), the place of supply is that state and the developer's invoice or self-billing statement carries no Belgian VAT, with the reverse-charge mention, and the amount goes in the intra-EU services listing.
- **The store collects and remits consumer VAT.** Never book Belgian output VAT on app store proceeds.
- **Refunds are decided by the store,** not by the developer. They reduce the store's payout and the developer's turnover.
- **Revenue is the proceeds from the store.** Most developers recognise the store's net proceeds (the amount the store pays for the service it buys) as turnover, because the store is the customer. Whatever the policy, apply it consistently and disclose it.
- **Deferral still applies** to annual plans: the store pays out over time or up front depending on the plan and the store's terms; recognition follows the service period, not the payout date.

## 3. Sponsored recipe placements (B2B)

Brands and retailers pay for featured recipes during a campaign.

- **Earned when the placement runs,** over the campaign period, not when the contract is signed or invoiced.
- **Invoiced in advance:** debit 400, credit 493 (and 451 for Belgian customers); release to 70 as the campaign runs.
- **Invoice format:** to a Belgian VAT-registered customer, a structured e-invoice over Peppol (see `invoices-and-peppol.md`). To a customer in another member state, no Belgian VAT, reverse-charge mention, intra-EU listing.
- **Make-goods** (free extra placements because a campaign under-delivered) extend the period over which income is earned; they are not a cost.
