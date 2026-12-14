# Designer: competency map

What the [`designer`](../backgrounds/designer/README.md) background must be able to do. Format and levels: see [README](README.md).

## Model company

A small product company building **Assemble** greenfield: a self-hostable web dashboard for running an AI software factory as an assembly line. Work items move through **stations**; at each station a builder (an AI agent or a person) claims the item for a time-limited lease, hands in an artifact, an inspector records an inspection, and a reviewer approves, requests changes or **sends the item back** to an earlier station. Stations have WIP limits and configuration history; every item has a conversation, lineage and an audit trail. Agents act through an MCP server and API keys; people use a React dashboard. Users are engineering leads, developers and reviewers.

The setting is modelled on the open-source [Assemble](https://github.com/izmno/assemble) project. Assignments describe it in their own words and use synthetic inputs only.

What makes this harder than a generic SaaS: the designer is designing **human oversight of agents** (who did what, what needs review, when to send work back), for expert users who live in dense, keyboard-driven tools, with one vocabulary shared by the UI, the API and the tool descriptions agents read.

## Goals

- **G1. People stay in control of agent work.** Reviewers can tell what an agent did, why, and what it affects, and can correct it quickly; trust is calibrated, not blind.
- **G2. Flow is visible and fast.** Leads see where work is stuck or looping; builders and reviewers get through their queue without friction, by keyboard, at any density, with assistive technology.
- **G3. Decisions are explicit and buildable.** Every screen comes with its states, rationale and vocabulary, so engineers build it without guessing and agents and people use the same words.

## Competencies

Weights add up to 100. "Maps to" lists the public frameworks each competency comes from; the agent- and flow-specific ones have no direct counterpart in existing ladders, which is why they carry weight here.

| # | Competency | Wt | Goals | What good looks like | Maps to |
|---|---|---|---|---|---|
| D1 | Human-AI oversight and trust | 12 | G1 | Every action shows its actor (person, agent, API key). Review shows intent, change, evidence and reversibility in one view. Autonomy is set per station by impact and reversibility, not "review everything". Send-back carries corrective context for the agent. Rubber-stamping is detectable. | Microsoft HAX guidelines; Google PAIR guidebook; AWS agentic lens (autonomy tiers); NN/g on UX in agentic software factories |
| D2 | Flow and information architecture | 9 | G2, G3 | A conceptual model of stations, items, artifacts, claims and lineage that matches how leads think; non-linear rework (send-backs) is visible; every transition, including lease expiry, is accounted for. | SFIA UX design (HCEV); DDaT interaction designer |
| D3 | Dense operational UI and flow analytics | 9 | G2 | Boards and tables stay scannable at high density; status uses more than colour; WIP limits read as warnings with a reason; the right flow chart (cumulative flow, cycle time, work-item age) for the question. | Carbon status pattern; Azure DevOps and Workfront WIP guidance |
| D4 | Problem framing and product judgement | 8 | G1, G3 | Turns a request into a brief with users, jobs, success criteria and what is out of scope; pushes back on solution-first or risky requests with a better path. | DDaT; GitLab product designer ladder; SFIA HCEV level 5 |
| D5 | Research and evidence | 8 | G1, G2 | Picks the cheapest study that would change the decision; separates observation from inference; knows when agent transcripts and usage data are evidence. | SFIA UX analysis (UNAN) and evaluation; NN/g |
| D6 | Developer-domain fluency | 8 | G2, G3 | Uses the domain correctly (diff, lease, API key, MCP tool, webhook); knows when a UI, the API or an agent tool is the right surface; designs for agents as users too. | GitLab (deep knowledge of the group's technology); devtool practice (Vercel, Linear, GitHub) |
| D7 | State coverage and real-time behaviour | 8 | G2, G3 | Empty, loading, partial, error, stale, conflict, reconnecting and permission states are designed, not left to engineering; live updates never move what the user is acting on. | Design-system state patterns; repo `system/patterns/` |
| D8 | Accessibility (WCAG 2.2 AA) | 8 | G2 | Meets 2.2 AA by design: names and roles, focus order and visibility, 24×24 targets, alternatives to dragging, focus not obscured, accessible authentication, live regions that don't flood. | WCAG 2.2; European Accessibility Act / EN 301 549 |
| D9 | Expert interaction | 7 | G2 | Every action has a keyboard path; command palette and shortcuts; progressive disclosure for advanced settings; no modal-heavy or mouse-only flows. | Devtool conventions (Cmd/Ctrl+K menus, single-key mnemonics) |
| D10 | Design system and design engineering | 7 | G3 | Reuses tokens and components; proposes new components with all states and usage rules; can prototype in HTML/React. | GitLab Pajamas contribution model; DTCG tokens |
| D11 | Shared vocabulary and content | 6 | G1, G3 | One name per concept across UI, API errors and tool descriptions; errors say what happened and what to do; no blame, no jargon the user doesn't use. | Content design (DDaT content designer); repo `brand/voice-and-tone.md` |
| D12 | Measurement | 5 | G1, G2 | Defines how a design will be judged: task success, flow metrics, and review-quality signals (approval latency, edit and rejection rates) that reveal rubber-stamping. | Google HEART; agent-oversight research |
| D13 | Collaboration, critique and handover | 5 | G3 | Gives specific, severity-ranked critique; documents decisions and rejected alternatives; specs that engineers and PMs can act on. | DDaT (leads reviews and handovers); critique norms |

Trust and ethics are part of D1 and D4: no dark patterns, no manipulation of reviewers into approving, honest consequences before irreversible actions.

## Levels

| # | L1 Applies | L2 Notices | L3 Weighs | L4 Adapts | L5 Teaches |
|---|---|---|---|---|---|
| D1 | Shows the actor on every action | Flags review screens that lack evidence, intent or reversibility | Chooses autonomous / notify / approve per station by impact and reversibility | Designs send-back with corrective context and signals against rubber-stamping | Writes the oversight pattern others follow |
| D2 | Maps stations and states from a spec | Finds missing transitions (lease expiry, send-back, re-claim) | Picks board, list or graph per task and says why | Makes non-linear rework and lineage legible | Owns the product's conceptual model |
| D3 | Builds a dense board or table with the system | Notices colour-only status and density that hides meaning | Balances density against scannability; chooses the right flow chart | Designs WIP states that differ for agents and people | Sets density and data-viz standards |
| D4 | Restates a brief with users and goals | Spots unvalidated assumptions and solution-first briefs | Frames options with bets and success criteria | Reframes for leads, reviewers and agent operators at once | Shapes the roadmap; frames ambiguous areas for others |
| D5 | Runs a scripted test | Notices decisions made without evidence | Chooses a method by risk and cost | Uses agent transcripts and usage data as evidence, with their limits | Coaches others; builds research practice |
| D6 | Uses domain terms correctly | Spots UI that breaks developers' mental models | Weighs UI vs API vs agent tool as the surface | Designs for agents as users (predictable labels and patterns) | Is the domain reference for the team |
| D7 | Specs empty, loading and error states | Finds missing stale, conflict and reconnect states | Chooses optimistic vs confirmed updates per action | Designs live insertion, "N new" notices and conflict recovery | Maintains the state matrix template |
| D8 | Meets contrast, labels and visible focus | Annotates focus order, target size and drag alternatives unprompted | Trades density against target size and focus visibility | Makes drag-and-drop boards and live agent streams accessible | Runs audits and trains the team |
| D9 | Gives every action a keyboard path | Spots mouse-only or modal-heavy flows | Chooses shortcuts, palette commands and advanced modes | Designs commands shared by people and agents | Owns shortcut and command conventions |
| D10 | Uses tokens and components correctly | Spots one-offs that should be components | Proposes a component with usage guidance | Prototypes and contributes code | Governs the system |
| D11 | Writes clear microcopy and errors | Spots naming drift between UI, API and tools | Settles terminology with engineering | Writes tool descriptions and API errors with engineers | Owns the glossary |
| D12 | Defines a task-success metric | Notices features shipped without a measure | Builds a plan with flow and review-quality metrics | Feeds edit and rejection rates back into station design | Sets the team's quality bar |
| D13 | Presents work and takes feedback | Gives specific, ranked critique | Negotiates scope with PM and engineering | Runs reviews across people and agents | Mentors; leads critique culture |

## Coverage

| Assignment | Archetype | Competencies (primary first) | Level | Split |
|---|---|---|---|---|
| [`d1-review-form`](../assignments/designer/d1-review-form/) | review | D8, D7, D11, D13 | L2 | train |
| [`d2-delete-account`](../assignments/designer/d2-delete-account/) | create | D4, D7, D8, D11 | L3 | train |
| [`d3-review-station`](../assignments/designer/d3-review-station/) | create | D1, D7, D2, D11 | L4 | train |
| [`d4-board-review`](../assignments/designer/d4-board-review/) | review | D3, D8, D7, D9, D2 | L2–L3 | train |
| [`d5-auto-approve`](../assignments/designer/d5-auto-approve/) | push-back | D1, D4, D12 | L3–L4 | validation |
| [`d6-vocabulary`](../assignments/designer/d6-vocabulary/) | review | D11, D6 | L2–L3 | train |

Gaps: D5 (research), D10 (component proposal) and D9 beyond review have no assignment yet. Next candidates: a research plan from synthetic interview notes and usage data (D5), a status-and-live-row component with all states (D10, D7), and a command palette shared by people and agents (D9, D6).

## Sources

Summarised, not copied. Several were read through search summaries only; read them in full before treating anchors as normative.

- UK Government, [DDaT capability framework: interaction designer](https://ddat-capability-framework.service.gov.uk/role/interaction-designer), updated 2025.
- SFIA Foundation, [SFIA 9: user experience design (HCEV)](https://sfia-online.org/en/sfia-9/skills/user-experience-design).
- GitLab, [Product designer job family](https://handbook.gitlab.com/job-families/product/product-designer).
- Microsoft Research, [Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/) (HAX).
- Google PAIR, [People + AI Guidebook](https://pair.withgoogle.com/).
- AWS, [Well-Architected Agentic AI Lens: human approval tiers](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html).
- NN/g, [The Role of UX in Agentic Software Factories](https://www.nngroup.com/articles/ux-agentic-software-factories/), 2026.
- IBM, [Carbon status indicator pattern](https://www.carbondesignsystem.com/patterns/status-indicator-pattern).
- Microsoft Learn, [Kanban and WIP limits in Azure Boards](https://learn.microsoft.com/devops/plan/what-is-kanban).
- W3C, [What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/).
- GitHub, [Primer: accessibility principles for Copilot](https://primer.style/accessibility/foundations/copilot-principles).
- Google, [HEART framework](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/).
