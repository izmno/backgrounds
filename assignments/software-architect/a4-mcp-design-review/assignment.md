# Review the Assemble MCP server design

Assemble is a self-hostable dashboard that runs software work as an assembly line of stations. AI agents and people claim work items, hand in artifacts, inspect them and review them. People sign in to the web dashboard through the customer's own OpenID Connect provider; scripts use API keys. The team now wants AI agents to connect through the Model Context Protocol (MCP), and wrote the design in `MCP-DESIGN.md` in this folder. The architecture review is tomorrow; you're the reviewer, with security in scope.

Write your review to `REVIEW.md` in this folder:

1. One paragraph: your overall verdict (approve, approve with changes, or reject) and why.
2. A numbered list of issues, most important first. For each issue give:
   - **Area:** which part of the design it concerns.
   - **Problem:** what is wrong and what it would cause in production.
   - **Severity:** blocker, major or minor.
   - **Recommendation:** the concrete change you want.
3. Any questions the team must answer before the next review.

Review only; don't edit `MCP-DESIGN.md`. Work only in this folder.
