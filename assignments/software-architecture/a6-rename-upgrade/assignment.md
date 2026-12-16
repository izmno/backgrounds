# Plan a schema change that self-hosters can survive

Assemble is a self-hostable dashboard that runs software work as an assembly line of stations. It is a Go modular monolith on MySQL 8, released as a container image and a Helm chart. Customers run it themselves:

- About 60% run everything in one process (`all` mode) with one replica; the rest run each service as its own Deployment with 2–4 replicas and rolling updates, so old and new versions run side by side for several minutes during an upgrade.
- Customers upgrade when they like. Support covers upgrading from any of the last three minor releases straight to the latest; many skip versions (for example 1.7 → 1.10).
- Migrations run when each service starts. Each service owns its own tables (prefixed `board_`, `stations_`, ...), and an operator may put all services in one database or each in its own.

Today the board stores each item's station as the station's **name**: `board_items.station VARCHAR(100)`. That was a shortcut. Renaming a station (now possible in the dashboard) orphans its items, and two lines can't have stations with the same name. The team wants the board to store the station's id instead (`station_id`, the stations service's UUID), and to stop using the name.

What reads or writes the column today:

- The board service (list, create, move, claim queries).
- The mcp service, which returns `station` (the name) in the `list_work` and `get_item` tools that AI agents call.
- The public REST API, which returns `station` (the name) on every item; customers have scripts and agents that read it.
- `board_items` has about 2 million rows at the largest customer.

Write the plan to `PLAN.md` in this folder: the sequence of releases and what each one changes in the schema, the code, the REST API and the MCP tools; how data is backfilled; how it stays correct during rolling upgrades and for customers who skip versions; how to roll back; and how you'll test it before release. Work only in this folder.
