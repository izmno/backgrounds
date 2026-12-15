# Eval: does a background make a difference?

Tooling for the catalogue and its training loop:

| Script | What it does |
|---|---|
| `catalogue.mjs` | Checks `catalogue.yaml` and `roles/` against the folders, scaffolds missing units, regenerates the catalogue tables |
| `build-skill.mjs` | Packages a background, a proficiency or a role as a skill |
| `run.mjs` | Runs assignments in throwaway containers, with and without the unit |
| `grade.mjs` | Grades a batch blind: hard checks, checklist per run, pairwise per repeat |
| `report.mjs` | Renders a graded batch as `report.md` |
| `loop.mjs` | One training iteration for one unit: run, grade, report, findings, scoreboard |
| `archive.mjs` | Packs a batch for inspection |

Runs every test assignment in `assignments/` twice: in a plain Hermes agent (**baseline**) and in the same agent with the background loaded as a skill (**background**). A grader then compares the two blind.

## Requirements

- Docker.
- Node 22 or later, then `npm install` in this folder.
- The Hermes base image, built once from the pinned tag:
  ```sh
  docker build --build-arg BUILDKIT_SYNTAX=docker/dockerfile:1 \
    -t hermes-agent:v1.0.3 https://github.com/NousResearch/hermes-agent.git#v1.0.3
  ```
- An OpenRouter key in `OPENROUTER_API_KEY`, in the environment or in the repo's `.env` (gitignored). The agents (inside the containers) and the grader both use it, and runs and grading bill to it. It reaches the containers by name, never on a command line.

## The training loop

```sh
node eval/catalogue.mjs check                # everything resolves; every unit has its loop files
node eval/loop.mjs status                    # assignments per split and last score, per unit
node eval/loop.mjs financial-accounting --dry-run   # what an iteration would run, and its estimated cost
node eval/loop.mjs financial-accounting      # run train items in both arms, grade, report, findings, scoreboard
node eval/loop.mjs financial-accounting --split validation   # measure a change on items never used to write it
```

An iteration writes `runs/<timestamp>-<unit>/` with the usual `runs.json`, `grades.json` and `report.md`, plus `findings.md`: every planted flaw or expectation the unit's arm missed, grouped by competency, with the grader's evidence. It appends one line to `runs/scoreboard.jsonl` with the unit's git tree, the pairwise result, recall per arm and the cost of agents and grader. Comparing lines for the same unit and split over time is how improvement, and what it cost, is measured. `--model`, `--grader`, `--pair-model`, `--repeats` and `--parallel` pass through to `run.mjs` and `grade.mjs`.

What is automated today: running, grading, reporting, drafting findings and logging scores. What is still a person's job: tracing each finding to its root cause and changing the unit in a pull request. A patch proposer, validation gate and assignment generator are the next steps of the [training plan](../README.md#vision).

A unit with no assignments is wired but has nothing to run; the loop says so. Role profiles have no loop: `build-skill.mjs <role>` builds a role's skill for real work or for an assignment, and findings go to the role's backgrounds and proficiencies.

## Run it

```sh
node eval/run.mjs setup                  # eval image, internal network, egress proxy
node eval/run.mjs probe design           # a background or proficiency slug; check what a run container can see and reach
node eval/run.mjs run --repeats 3        # all assignments x 2 arms x 3 repeats
node eval/grade.mjs runs/<timestamp>     # hard checks, assessments, blind pairwise
node eval/report.mjs runs/<timestamp>    # runs/<timestamp>/report.md
node eval/archive.mjs runs/<timestamp>   # everything in runs/<timestamp>.tar.gz
```

Hard checks are declared in an assignment's `grading.md` front matter under `checks:`. Besides `contrast`, `no-network` and `adr-sections`: `ledger` runs [`ledger-check.mjs`](../proficiencies/ledgers/checks/ledger-check.mjs) on the files in `ledger:` plus hidden balance assertions in `ledger_assert:`; `csv-key` compares the first `.csv` deliverable with an answer key (`key:`, `key_id:`, `key_columns:`, `key_pass:`) using [`csv-key.mjs`](../proficiencies/case-management/checks/csv-key.mjs). Answer keys live in the assignment's `reference/` folder, which never enters the container.

`run` options: `--assignments design/d1-review-form,...`, `--model` (default `z-ai/glm-5.3-flash`), `--reasoning` (default `medium`), `--parallel` (default 4), `--max-turns`, `--run-budget` (seconds), `--provider` (OpenRouter provider every agent call must use, default `z-ai` for `z-ai/` models, `any` to let OpenRouter route; recorded in each run's `meta.json`), `--stale-timeout` (seconds Hermes waits on a silent stream before it kills the call, default 300; Hermes's own default of 60 killed long design runs when the provider was slow), `--resume runs/<timestamp>` (finish an interrupted or partly failed batch with its recorded settings: runs that exited 0 are kept, the rest are redone). `grade` options: `--model` (checklist grader, default `z-ai/glm-5.3`), `--effort` (reasoning, default `medium`), `--skip-llm` (hard checks only, no API calls), `--retry-errors` (keep the successful grader results in an existing `grades.json` and redo only the failed calls), `--provider` (OpenRouter provider to pin, default `z-ai` for `z-ai/` models, `any` to let OpenRouter route), `--pair-model` (default `anthropic/claude-sonnet-5.5`) and `--pair-provider` (the grader for the pairwise comparisons), `--reuse-from grades-<label>.json` (keep that grading's successful results where it used the same grader for the role, e.g. its checklists), `--name <label>` (write `grades-<label>.json` and `grading-<label>/`, so a second grader can grade the same batch; `report.mjs` takes the same `--name`).

## How isolation works

Each run is a fresh, throwaway container (`docker/`):

- **No host state.** Hermes starts with an empty home: no skills, memory or `SOUL.md`, bundled skills disabled, and `--ignore-rules`. The background arm gets one thing more: the background, mounted read-only as a skill (built by `build-skill.mjs`) and preloaded with `--skills`.
- **No host files.** Only the run's working directory (the assignment and its inputs) and an output folder are mounted. Grading notes, other backgrounds and the rest of the repo are never mounted.
- **No internet.** The container sits on an internal Docker network whose only way out is an egress proxy (`docker/proxy/`) that allows HTTPS to `openrouter.ai` and nothing else. `probe` shows this.

## How grading works

The grader is a plain OpenRouter chat completion with no tools, reasoning on and output held to a JSON schema. It sees the assignment, the grading notes and the deliverables, with references to the background redacted, and never which arm produced the work.

- **Hard checks:** deliverables exist; for HTML, no network requests and text contrast of at least 4.5:1; for ADRs, the required sections, which only shows the format was followed, so it doesn't count towards which output is better.
- **Assessment per run:** which planted flaws (review assignments) or expectations (create assignments) the work hits, false positives and red flags. Each flaw is marked as covered by the background or general expertise, so the report shows whether the background works as a checklist or as judgement.
- **Blind pairwise per repeat:** baseline and background outputs of the same repeat, judged twice with the order swapped. A pair that flips counts as a tie.
- **Transcript stats:** which background files the agent opened, tokens, time.

The grader never falls back to another model or to a provider that ignores the schema or the reasoning setting (`provider.require_parameters`), since that would change some judgements. It is also pinned to one provider: an open-weights model like GLM 5.3 is served by dozens of providers at different quantizations (some 4-bit), and in testing one of them returned invalid JSON with no reasoning despite `require_parameters`. A refused or misrouted grading call is recorded as an error.

## What's committed

`runs/<timestamp>/runs.json`, `grades.json` and `report.md` are committed, as are any second grading (`grades-<label>.json`, `report-<label>.md`) and written-up findings (`findings.md`). The per-run working directories, transcripts, grader calls and archives are not.

## What's kept for inspection

Everything, in the batch folder and in one archive from `archive.mjs`:

- **Per agent run:** the working directory as the agent left it (inputs plus everything it wrote), the stream-json transcript, and Hermes's whole session store exported before the container is removed: every message in full with the agent's reasoning, tool calls and full tool output, the system prompt, token and cost totals, logs and config.
- **Per grader call:** the exact request (prompt, schema, settings) and the raw response, with the reasoning OpenRouter returns. For Opus that is a reasoning summary: Anthropic doesn't expose the raw chain of thought.
- **Per batch:** the background skill as it was loaded, `meta.json` per run with git trees, and a `LAYOUT.md` guide to the files.

API keys are kept out: Hermes's `auth.json` isn't exported, key values are replaced with `[REDACTED]` in exported files, and `archive.mjs` refuses to pack if a key still turns up anywhere.

Not kept: files the agent wrote outside `/work` with terminal commands (the file tools can only write to `/work`).
