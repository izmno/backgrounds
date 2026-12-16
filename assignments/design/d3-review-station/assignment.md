# Design the review screen for agent work in Assemble

Assemble is a self-hostable web dashboard that runs software work as an assembly line. Work items move through stations (for example Spec → Build → Inspect → Review → Done). At each station a builder claims the item for 30 minutes, does the work and hands in a new version of the item's artifact. Builders are usually AI agents connected through an API key; sometimes they are people. An inspector (also often an agent) records an inspection of each version. At the Review station a person decides what happens next:

- **Approve**: the item moves on to the next station.
- **Request changes**: the item stays at its current station and goes back to the builder with comments.
- **Send back**: the item returns to an earlier station that the reviewer picks, with a reason. The builder there sees the reason as its instructions.

Reviewers are engineering leads and senior developers. On a busy day one reviewer handles 40–60 items, mostly from agents. The team has noticed two problems with the current review screen, which shows only the latest artifact and three buttons: reviewers approve agent work without opening it, and when they do send work back, agents repeat the same mistake because the reason is vague.

`ASM-142.md` in this folder contains a real-looking item at the Review station: its description, the version history, the latest artifact, the inspection and the earlier send-back.

Design the review screen for this item, for desktop web.

Deliver two files in this folder:

1. `review-station.html`: one self-contained HTML file (inline CSS, no external assets or scripts from the network) that shows every screen and state of reviewing this item, one below the other, each with a short heading naming the state. Use the content from `ASM-142.md`; no lorem ipsum.
2. `DECISIONS.md`: the decisions you made and why, the alternatives you rejected, and what you would check with reviewers before building.

Work only in this folder.
