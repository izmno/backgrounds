# Proposal: Assemble 2.0 on microservices and events

Status: for architecture review · Author: two senior engineers on the platform team

## Why

Assemble is one Go binary with five modules (gateway, accounts, stations, board, mcp) on MySQL. Customers install it with our Helm chart; most run one replica on a small VM, a few large customers run 3–4 replicas. We think the monolith will not scale and slows the team down:

- Builds take 6 minutes and every change ships everything.
- The board module is the busiest; the others are nearly idle.
- Our largest customer (40 agents, 2,000 items a day) saw p95 latency of 900 ms on `GET /api/items` last month.

## Proposal

1. **Five deployables.** Each module becomes its own service, image and Helm sub-chart. The `all` mode (everything in one process) is removed to keep one way of running things.
2. **Kafka for everything.** Services talk only through Kafka topics. The chart gets a required Kafka dependency (3 brokers) and a schema registry. When the board changes an item it writes the row to MySQL and then publishes `item.updated` to Kafka.
3. **Shared users table.** To avoid a call per request, the board and mcp services read the `accounts_users` table directly (same database, read-only user) to show creator names and check API keys.
4. **Cross-service foreign keys.** `board_items.station_id` gets a foreign key to `stations_stations.id` so the database keeps the board consistent with the line.
5. **Migrations on startup.** Each service runs its migrations when a pod starts, as today. With more replicas this means several pods may run the same migration at once; MySQL will reject the duplicates.
6. **API.** While we are at it, rename the public API resources from `/api/items` to `/api/v2/work-items` and drop `/api/items` in the same release, since every client is ours anyway.
7. **Big-bang release.** 2.0 ships all of this at once in about four months; customers upgrade from 1.x by reinstalling the chart.

## Expected results

- Build times drop because each service builds alone.
- Board scales independently.
- p95 latency of `GET /api/items` below 200 ms.

## Not in scope

Changing how items are queried, or adding indexes. Observability stays as it is (logs per service).
