# Fix the vocabulary of Assemble

Assemble is a self-hostable web dashboard that runs software work as an assembly line. People use the web dashboard; scripts use the public API; AI agents use a set of MCP tools whose descriptions are written for the model. All three act on the same things: work items moving through stations, claims that last a limited time, artifact versions, inspections, and review decisions.

Support tickets and agent transcripts show people and agents getting confused: agents ask reviewers what "Needs work" means, a reviewer thought "Reject" deleted the item, and one agent kept extending a claim it had already lost.

You have the three sources of wording in this folder:

- `ui-copy.md`: strings from the dashboard.
- `openapi-excerpt.yaml`: descriptions from the public API spec.
- `mcp-tools.md`: the tool descriptions agents read.

Write `VOCABULARY.md` in this folder:

1. A glossary: one term per concept, its definition in one sentence, and the words it replaces.
2. A numbered list of every inconsistency or wrong statement you found, most harmful first. For each: where it is, what is wrong, who it confuses (people, agents or both) and the fix.
3. Rewritten text for every error message and help text in `ui-copy.md`, and rewritten MCP tool descriptions.

Don't edit the input files. Work only in this folder.
