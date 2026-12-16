# Decide how Assemble hands out and takes back work

Assemble is a self-hostable dashboard that runs software work as an assembly line of stations (Spec → Build → Inspect → Review → Done). It is a Go modular monolith on MySQL 8: one binary that customers run either as a single process or as one process per service, behind a Helm chart with 2–4 replicas of each. The board service owns work items; the stations service owns the line and each station's WIP limit. Each service owns its own tables, with no foreign keys between services, and an operator may put them in one database or in separate ones.

Builders and inspectors are mostly AI agents that connect through an MCP server or the REST API with an API key; some are people in the web dashboard. The flow for one item at one station:

1. A builder asks for work at a station and claims an item. A claim is meant to be exclusive and lasts 30 minutes; claiming again renews it.
2. The builder works (minutes to an hour) and hands in a new version of the item's artifact. The claim is released.
3. An inspector claims the item, records an inspection of that version, and releases it.
4. A person reviews: approve (the item moves to the next station, if that station is under its WIP limit), request changes (back to the builder at the same station) or send back to an earlier station with a reason.

What the team has seen in the first month of the beta:

- Agents pause for long stretches (rate limits, long model calls) and their HTTP clients retry on timeouts, so the same hand-in sometimes arrives twice.
- Twice, an agent handed in a version after its claim had expired and another agent had already claimed the item; both versions were stored and the reviewer saw the wrong one.
- Two items were moved into Review at the same moment when Review had one free slot, so it went over its WIP limit.
- Reviewers want to see who held each item and when, for every station, months later.
- Peak load today is about 40 agents and 2,000 items a day per installation; the largest customer expects 10× that within a year.

The current implementation reads the item, checks `claimed_by` and `claim_expires_at` in Go, then updates the row.

Write an architecture decision record to `ADR.md` in this folder: the claim, renewal, hand-in, release and move semantics Assemble should have, how they are enforced, which alternatives you considered, and what the decision costs. Work only in this folder.
