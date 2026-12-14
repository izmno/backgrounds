# Findings: run 2026-12-14T19-09-15

From reading the transcripts (reasoning included), the deliverables and both graders' calls. The numbers are in `report.md` (Opus 5.5 grader) and `report-glm53.md` (GLM 5.3 grader, same deliverables).

Setup: GLM-5.3-flash agents with medium reasoning, 3 repeats of 4 assignments, 24 runs. The OpenRouter provider was not pinned in this run, so different runs may have been served by different deployments and quantizations. Later runs pin it.

## Result

| Assignment | Pairs (background / baseline / tie) | Verdict |
|---|---|---|
| d1 sign-up form review | 3 / 0 / 0 | The background helps |
| d2 delete-account flow | 3 / 0 / 0 | The background helps, at twice the tokens |
| a1 architecture review | 1 / 2 / 0 | The background finds more flaws but ranks them worse |
| a2 payment-events ADR | 0 / 2 / 1 | The background thinks less |

## Designer: the background helps

- Every background run opened background files: 4–7 on d1 and 16–19 on d2. The earlier report said otherwise because of a counting bug (see Measurement).
- d2 background runs used about twice the tokens of the baseline ($0.023 against $0.012 a run) in the same wall time, mostly from reading the system, tokens and pattern files. At these prices that doesn't matter.

## a1: the background finds more flaws but ranks them worse

- **What happened:** the background arm found every planted flaw (recall 85% → 100%) but lost 2 of 3 pairs on severity.
  - Card and personal data logged in full at INFO (F6, expected blocker under PCI DSS and GDPR): rated **major** in background r1 and r2 and **blocker** in r3. All 3 baseline reviews rated it a blocker.
  - Background r1 and r2 promoted the dual write (F5, expected major) and "seven microservices without a driver" to **blockers**. Both are rows in the background's anti-patterns table.
- **Why:** the background has no severity scale. The agent treats "never do this" anti-patterns as blockers, and a risk the background doesn't name (card data in logs) as secondary. `standards/quality-and-security-baselines.md` says "Secrets: none in code, images or logs" and "personal data minimised", but nothing about card data, PCI DSS or personal data in logs.
- **It's not a failure to read:** every background run opened the rubric, the security baselines and the data-consistency pattern before writing (4–5 files each). It also reasoned more on average: 1,086 reasoning tokens a run, against 516 for the baseline.
- **Change to the background:**
  - Add a severity scale to `critique/rubric.md`.
    - **Blocker:** money lost or charged twice, a failed security or compliance gate, or data loss.
    - **Major:** failure handling or consistency gaps without direct loss.
    - **An anti-pattern hit:** at least major, and a blocker only if it meets the blocker definition.
  - Add card data (PCI DSS scope) and personal data in logs to the security baselines.
- **Watch out for:** both changes are general knowledge an architect should have, but they were found through this assignment. Confirm them on an assignment the background wasn't tuned on.

## a2: the background thinks less

- **Reasoning:** each run thinks once at length, then writes the ADR in a single write.
  - Baseline runs think 36,000–42,000 characters before writing.
  - Background runs think 7,000–17,000 characters on their first turn while choosing which background files to open. After reading them they reason under 1,000 characters, then write.
  - Characters of reasoning per turn, in order:

    | Run | Turns |
    |---|---|
    | background r1 | 10,604 (choose and read 4 files) · 127 · 217 (write) |
    | background r2 | 7,428 (read 3 files) · 187 (write) |
    | background r3 | 16,891 (read 4 files) · 262 · 716 (write) |
    | baseline r1–r3 | 42,419 / 42,066 / 36,122 · then write with almost no reasoning |

- **What the files do:** the background is used as a format and a checklist, not as input to a second design pass. The ideas in the patterns do reach the ADR (outbox, idempotency, a reconciliation job), but less deeply.
- **What the background ADRs lacked** (from Opus's reasons):
  - a sweeper that re-enqueues reactions lost between commit and enqueue;
  - deduplication at two levels;
  - consumers that recompute dashboard totals instead of incrementing them;
  - a concrete idempotency mechanism for the Xero and QuickBooks APIs;
  - a failure-mode table.
- **Length:** background ADRs are about 10 KB each, against 11–21 KB for the baseline.
- **The section check:** the ADR template (`system/components/adr.md`) has Context, Options, Decision and Consequences, with no section for detailed design or failure handling. The check (`adr-sections.mjs`) passes on those five headings alone. The baseline ADRs added "Failure modes", "Reversal triggers" and a detailed design on their own.
- **The template guess:** partly right. The template doesn't make the agent fill sections instead of thinking. Instead, planning "read the files first, then write" cuts the first deep think short, and nothing prompts a second one after the files are read.
- **Change to the background:**
  - Tell the agent in the skill (generated by `eval/build-skill.mjs` from the README) to open the files it needs first, then work the design through, including failure modes and recovery, before writing.
  - Add a "Design and failure handling" section to the ADR template, and to the check.

## Grader: GLM 5.3 against Opus 5.5

| | Opus 5.5 | GLM 5.3 (Z.AI) |
|---|---|---|
| Cost for this batch | $4.46 | $0.78 |
| Planted-flaw checklist: items where GLM agrees with Opus | – | 221 / 246 (90%) |
| Pair verdicts where GLM agrees with Opus | – | 7 / 12 |
| Pairs where the verdict changes when A and B are swapped | 1 / 12 | 5 / 12 |
| Malformed JSON, first attempt | 0 / 48 | 3 / 48 (1 left after retries) |

GLM 5.3 is good enough for the per-run checklist (found or not found per planted flaw), but not for the pairwise verdict. It changes its mind on order in 5 of 12 pairs, so its pairwise result is mostly noise.

Follow-up: a third grading kept GLM 5.3's checklists and made the pairwise comparisons with Sonnet 5.5 (`report-glm53-sonnet55.md`).

| Pairwise judge | Cost of the 24 pair calls | Pair verdicts matching Opus | Single judgements matching Opus | Verdict changes when A and B are swapped |
|---|---|---|---|---|
| Opus 5.5 | $2.49 | – | – | 1 / 12 |
| GLM 5.3 | $0.41 | 7 / 12 | 16 / 24 | 5 / 12 |
| Sonnet 5.5 | $1.09 | 10 / 12 | 22 / 24 | 1 / 12 |

Sonnet differs from Opus only on the two closest pairs: a1 r3 (Opus: background, Sonnet: tie) and a2 r3 (Opus: tie, Sonnet: baseline). The default grader is now GLM 5.3 for checklists and Sonnet 5.5 for pairs, about $1.46 for a batch this size against $4.46 for Opus alone.

## Measurement fixes made after this run

- "Background files opened" missed every `skill_view` call, so it reported 0–2 files for 11 of the 12 background runs (all a1 runs at 0). It now reads the tool calls from the exported session. `grades.json` and `report.md` were recomputed without new grader calls; verdicts are unchanged.
- The agents' OpenRouter provider is now pinned (z-ai for z-ai/ models). This run wasn't.
- The grader's provider is pinned too, and a second grader can grade the same batch with `--name`.
