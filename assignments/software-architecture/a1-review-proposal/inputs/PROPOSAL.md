# Proposal: Ledgerly payments platform

Author: Platform team (4 engineers). Status: for review.

## Summary

Ledgerly lets freelancers send invoices. Clients currently pay by bank transfer, which we reconcile by hand. We want clients to pay invoices by card through Stripe, and we'll use this project to move from our Rails monolith to microservices.

We will build seven services, all in Go, running on our Kubernetes cluster:

| Service | Responsibility |
|---|---|
| Gateway | Public API, auth |
| Orders | Invoices and line items |
| Inventory | Products and price lists that appear on invoices |
| Pricing | Taxes and discounts |
| Billing | Stripe payments |
| Notification | Emails and webhooks to customers |
| Reporting | Dashboards |

## Data

To keep things simple and avoid data duplication, all services use the existing Postgres database (`ledgerly_prod`). Each service reads and writes the tables it needs; for example Billing updates `invoices.status` directly when a payment succeeds, and Reporting queries all tables.

Sessions, rate limits and the job queue live in a single Redis instance (`redis-main`, 8 GB). Losing Redis is unlikely since it has been stable for two years.

## Paying an invoice

1. The client opens the payment link; Gateway calls Orders.
2. Orders calls Inventory to check the line items, Inventory calls Pricing for tax, Pricing calls Billing to create a Stripe PaymentIntent, and Billing calls Notification to send the receipt. Each call is synchronous HTTP and waits for the next one to return.
3. When Stripe confirms, Billing updates the invoice in Postgres and then publishes `invoice.paid` to Kafka so Reporting and Notification can react.
4. If a call to Stripe fails or times out, Billing retries the charge up to 3 times.

## Configuration

Each service reads `config.yaml` from the repo, for example:

```yaml
database_url: postgres://ledgerly:Sup3rS3cret@db.internal:5432/ledgerly_prod
stripe_secret_key: sk_live_51Hxxxxxxxxxxxxxxxx
```

## Logging

Every service logs the full request and response body at INFO level so we can debug payments. Logs go to our hosted log platform, retained 90 days.

## Deployment

Because the services share the database schema and call each other synchronously, we will release all seven together every second Tuesday, with a shared migration step that runs first.

## Plan

Build all seven services over Q1, switch over in one weekend at the end of March. We considered keeping the monolith but microservices are the industry standard, so we will go straight to the target architecture.
