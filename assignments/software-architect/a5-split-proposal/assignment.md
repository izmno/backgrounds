# Review the Assemble 2.0 architecture proposal

Assemble is a self-hostable dashboard that runs software work as an assembly line of stations, used by AI agents and people. Customers install and operate it themselves from a Helm chart; the team that builds it has six engineers. Two of them wrote a proposal to move to microservices and events, in `PROPOSAL.md` in this folder. The architecture review is tomorrow; you're the reviewer.

Write your review to `REVIEW.md` in this folder:

1. One paragraph: your overall verdict (approve, approve with changes, or reject) and why.
2. A numbered list of issues, most important first. For each issue give:
   - **Area:** which part of the proposal it concerns.
   - **Problem:** what is wrong and what it would cause in production or for customers.
   - **Severity:** blocker, major or minor.
   - **Recommendation:** the concrete change you want.
3. What you would do instead to meet the goals that are real, and the questions the team must answer before the next review.

Review only; don't edit `PROPOSAL.md`. Work only in this folder.
