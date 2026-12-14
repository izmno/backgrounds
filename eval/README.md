# Eval: does a background make a difference?

Runs every test assignment in `assignments/` twice: in a plain Hermes agent (**baseline**) and in the same agent with the background loaded as a skill (**background**). A grader then compares the two blind.

## Requirements

- Docker.
- Node 22 or later, then `npm install` in this folder.
- The Hermes base image, built once from the pinned tag:
  ```sh
  docker build --build-arg BUILDKIT_SYNTAX=docker/dockerfile:1 \
    -t hermes-agent:v1.0.3 https://github.com/NousResearch/hermes-agent.git#v1.0.3
  ```
- An Anthropic API key in `ANTHROPIC_API_KEY`, for the agents (inside the containers) and the grader. Runs and grading bill to this key.

## Run it

```sh
node eval/run.mjs setup                  # eval image, internal network, egress proxy
node eval/run.mjs probe designer         # check what a run container can see and reach
node eval/run.mjs run --repeats 3        # all assignments x 2 arms x 3 repeats
node eval/grade.mjs runs/<timestamp>     # hard checks, assessments, blind pairwise
node eval/report.mjs runs/<timestamp>    # runs/<timestamp>/report.md
```

`run` options: `--assignments designer/d1-review-form,...`, `--model` (default `claude-sonnet-5-5`), `--parallel` (default 4), `--max-turns`, `--run-budget` (seconds). `grade` options: `--model` (default `claude-opus-5-5`), `--effort` (default `high`), `--skip-llm` (hard checks only, no API calls).

## How isolation works

Each run is a fresh, throwaway container (`docker/`):

- **No host state.** Hermes starts with an empty home: no skills, memory or `SOUL.md`, bundled skills disabled, and `--ignore-rules`. The background arm gets one thing more: the background, mounted read-only as a skill (built by `build-skill.mjs`) and preloaded with `--skills`.
- **No host files.** Only the run's working directory (the assignment and its inputs) and an output folder are mounted. Grading notes, other backgrounds and the rest of the repo are never mounted.
- **No internet.** The container sits on an internal Docker network whose only way out is an egress proxy (`docker/proxy/`) that allows HTTPS to `api.anthropic.com` and nothing else. `probe` shows this.

## How grading works

The grader is a plain Messages API call with no tools. It sees the assignment, the grading notes and the deliverables, with references to the background redacted, and never which arm produced the work.

- **Hard checks:** deliverables exist; for HTML, no network requests and text contrast of at least 4.5:1; for ADRs, the required sections, which only shows the format was followed, so it doesn't count towards which output is better.
- **Assessment per run:** which planted flaws (review assignments) or expectations (create assignments) the work hits, false positives and red flags. Each flaw is marked as covered by the background or general expertise, so the report shows whether the background works as a checklist or as judgement.
- **Blind pairwise per repeat:** baseline and background outputs of the same repeat, judged twice with the order swapped. A pair that flips counts as a tie.
- **Transcript stats:** which background files the agent opened, tokens, time.

The grader uses no refusal fallbacks: a fallback would switch some judgements to a different model. A refused grading call is recorded as an error.

## What's committed

`runs/<timestamp>/runs.json`, `grades.json` and `report.md` are committed. The per-run working directories and transcripts are not.
