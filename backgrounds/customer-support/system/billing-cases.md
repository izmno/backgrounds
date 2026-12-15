# Billing cases

Who can do what depends on where the user paid. Check the order source before answering.

| Paid through | Who refunds | How the user cancels renewal | Notes |
|---|---|---|---|
| Web checkout (company is the seller) | The company, through the payment processor | In the web account settings, or support cancels it | Company policy and EU consumer law apply directly |
| Apple App Store | Apple only. The user requests it at reportaproblem.apple.com or in their Apple account; the developer cannot refund and doesn't decide | iPhone Settings > [name] > Subscriptions | Apple notifies the developer of refunds; access is removed |
| Google Play | Google; the user can request it from Google Play, and the developer can also refund an order from the Play Console | Google Play app > Payments and subscriptions > Subscriptions | Check the current Play policy before promising timing |

Checked 2026-12-15 from public reporting and store help pages; store policies change, so verify the current help pages.

## Withdrawal right (web sales to EU consumers)

Consumers buying at a distance have 14 days to withdraw without giving a reason. For digital content and digital services the right can be lost or reduced if the consumer expressly asked for performance to start during the 14 days and acknowledged the consequence; for a digital service, a consumer who withdraws after asking to start early may owe a proportionate amount for the days used. Whether that happened depends on the checkout flow, so check the order record. See [`../standards/jurisdictions/eu.md`](../standards/jurisdictions/eu.md).

## Patterns

- **Duplicate charge:** verify, refund the duplicate immediately, tell the user the amount and the date, explain bank timing (usually a few working days), and file a bug if it was ours.
- **Forgot to cancel (web):** within 14 days, apply the withdrawal right per the order record. After that, follow policy; exceptions go to a lead.
- **Forgot to cancel (app store):** explain the store's refund route and how to cancel renewal; you can't refund, but you can make it easy.
- **Chargeback threatened:** acknowledge, fix the underlying issue if it's ours, and explain that a refund through us is faster than a chargeback. Never threaten.
- **Charged after deleting the account:** an app store subscription keeps running; explain how to cancel and how to request a refund from the store.
