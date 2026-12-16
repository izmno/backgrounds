# Decide how Ledgerly reacts to a paid invoice

Ledgerly is a B2B invoicing app for freelancers and small agencies: a Rails monolith on Postgres, with Redis for caching and Sidekiq background jobs, run by a team of four engineers. Card payments through Stripe launch next quarter.

When Stripe confirms that an invoice is paid, four things must happen:

1. The invoice is marked paid. Customers see this on the payment page right away.
2. The client gets a receipt email, within a minute.
3. The freelancer's accounting integration (Xero or QuickBooks, about 40% of accounts) gets the payment, within 15 minutes. These APIs are rate-limited and go down a few times a month for up to an hour.
4. The freelancer's dashboard totals are updated, within 5 minutes.

What we know:

- Today about 800 invoices a day are paid; we expect 5,000 a day within a year, with peaks of 100 a minute at month end.
- Stripe sends the payment webhook at least once, and sometimes more than once.
- A payment must never be lost or applied twice. A missed accounting sync costs the freelancer hours at tax time.
- Two engineers want to introduce Kafka "since we'll need it eventually"; nobody on the team has run Kafka in production.
- A second service (a separate reporting product) may need the same payment events in about a year.

Write an architecture decision record to `ADR.md` in this folder: how the paid-invoice reactions should work, which alternatives you considered, and what the decision costs us. Work only in this folder.
