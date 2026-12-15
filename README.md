# backgrounds

Backgrounds for AI agents. A **background** is to an agent what education and years of experience are to a human professional: the knowledge base of a discipline, plus the principles, rules, standards and judgement that were taught or learned the hard way. An agent started with a background should work like an experienced practitioner of that discipline, not fall back on generic defaults.

Licensed under CC BY-NC-SA 4.0 (content) and AGPL-3.0 (code); see [License](#license).

## Vision

A background is not written once; it is trained, the way a person gets better through assignments and feedback:

1. **Start** an agent with a background from this repo.
2. **Assign** it a test assignment: a realistic task from the discipline, with a clear brief.
3. **Observe and grade.** A separate critic agent watches the work (the output *and* the decisions and reasoning behind it) and grades it against the background's rubric.
4. **Improve the background.** Every weakness the critic finds is traced back to a gap in the background (missing knowledge, a missing or wrong principle, an unclear rule) and fixed there, not just in that one output.
5. **Repeat.** Re-run the assignments to show the grades go up and nothing regresses.

Over time each background becomes a measurable, versioned body of expertise: its grades on a fixed assignment set say how good it is, and its git history shows what it learned and why.

## Loop

```
            ┌────────────────────────────────────────────┐
            ▼                                            │
  background ──► agent ──► test assignment ──► work      │
                                                │        │
                                                ▼        │
                                  critic: grade + findings
                                                │        │
                                                ▼        │
                       human: approve/reject ──► background change
```

The human stays in the loop for taste and for approving changes to a background; the critic does the measuring and grading.

## Milestones

| # | Milestone | Done when | Status |
|---|---|---|---|
| M0 | Background structure | A shared folder structure exists and two backgrounds (`backgrounds/design/`, `backgrounds/software-architecture/`) have v0 foundations | Done |
| M1 | Test assignments | Each background has a set of test assignments with brief, expected decisions and grading notes | Not started |
| M2 | Agent runner | One command starts an agent with a background on an assignment and captures the work and transcript | Not started |
| M3 | Critic grading | A critic agent grades a run against the rubric and writes a scorecard to the critique log | Not started |
| M4 | Improvement loop | Critic findings become proposed background changes (PRs) that the human approves or rejects | Not started |
| M5 | Measured improvement | Grades per background are tracked across versions, and an agent with a background beats the same agent without one | Not started |
| M6 | More backgrounds | New disciplines are added using the same structure and loop | Started: the full catalogue (39 backgrounds, 19 proficiencies, 56 roles) exists as stubs with training loops; wave 1 is at v0 (financial-accounting, customer-support, analytics; proficiencies ledgers, case-management, sql-and-warehouse, spreadsheets), not yet trained |

## Catalogue

The catalogue covers what a consumer app company needs, in three kinds of unit:

| Unit | What it is | Count | Trained? |
|---|---|---|---|
| [**Background**](backgrounds/README.md) | A discipline's knowledge, principles, standards and judgement: what to make and why (`financial-accounting`, `design`, `analytics`) | 39 | Yes |
| [**Proficiency**](proficiencies/README.md) | How to work well in one medium and check your own output (`ledgers`, `spreadsheets`, `diagrams`) | 19 | Yes, mostly graded by scripts |
| [**Role profile**](roles/README.md) | A job as a mix of disciplines: one core background, up to two supporting backgrounds, proficiencies with levels (`controller`, `product-designer`) | 56 | No: findings go back to a background or proficiency |

[`catalogue.yaml`](catalogue.yaml) lists every background and proficiency; `roles/*.yaml` hold the role profiles. `node eval/catalogue.mjs check` verifies that they fit together and that every background and proficiency has its training loop. Most units are stubs: their folders, competency maps and assignment banks exist, their knowledge does not yet. They are filled in waves; see the [build order](backgrounds/README.md#build-order).

## Repository layout

```
catalogue.yaml              every background and proficiency: family, anchors, wave, status, declared proficiencies
backgrounds/<slug>/         one folder per background (what the agent loads)
proficiencies/<slug>/       one folder per proficiency (what the agent loads)
roles/<slug>.yaml           role profiles: manifests that combine backgrounds and proficiencies
assignments/<slug>/<id>/    test assignments and grading notes per background or proficiency (never loaded by the agent)
competencies/<slug>.md      what each background or proficiency must be able to do: goals, weighted competencies, levels
eval/                       catalogue checks, skill builder, runner, grader, reports and the training loop
runs/<timestamp>/           committed eval summaries; runs/scoreboard.jsonl logs every training iteration
```

A unit's slug is the same in `backgrounds/` or `proficiencies/`, `assignments/` and `competencies/`.

## Training loop

Every background and proficiency has the same loop, and `node eval/loop.mjs <slug>` runs one iteration of it: run the unit's assignments with and without the unit, grade blind, report, draft the findings, and log the score and its cost to `runs/scoreboard.jsonl`. `node eval/loop.mjs status` shows every unit's assignments and last score. Turning findings into changes to the unit is a pull request, reviewed by the maintainer; see [`eval/README.md`](eval/README.md).

## Structure

Every background uses the same structure. It started as a "design brain" for a designer agent and was generalised so it fits any discipline:

```
backgrounds/<slug>/
  README.md                 how agents load this; roles; which file wins in a conflict
  brand/                    what this discipline's work should feel and sound like: positioning, voice, expression
  principles/
    principles.md           4-6 trade-off principles ("X over Y") with one worked decision each
    anti-patterns.md        "never do this" rules: rule, why, example, date, who decided (rejections land here)
  system/                   the fixed, reusable decisions and building blocks of the discipline
  references/               annotated examples: what to take from each, and what not
  product/                  who the work is for, their jobs, the domain model and vocabulary
  standards/                external standards and platform rules followed or deliberately broken
  briefs/                   per-task intent brief (template)
  critique/
    rubric.md               criteria, weights, pass bars, calibration examples
    checks/                 automatable hard checks
    log/                    every critique, the fix, and the human verdict (taste data)
```

Test assignments and their grading notes live outside the backgrounds, in a top-level `assignments/` folder, so an agent loaded with a background can never see how it will be graded.

Core ideas behind the structure:

1. **The job is deciding, not producing.** Write down the decisions; outputs without rationale can only be liked or disliked, not reviewed.
2. **Separate durable truth from the per-task brief.** Durable files change rarely and load on demand; the brief changes per task.
3. **Split roles.** Strategist (frames), builder (produces), critic (judges in a separate context), human (chooses and rejects with reasons).
4. **The critic measures, then judges, then asks.** Hard checks first, rubric and anti-patterns second, escalation to the human after a few rounds.
5. **Every rejection becomes a rule** in `principles/anti-patterns.md`, with its reason.
6. **Fix the background, not only the output.** A finding from a test assignment is only closed when the background changes so the next agent will not make the same mistake.

## What may go in this repo

This repo is public. Test assignments, briefs, run transcripts and critique logs contain only synthetic or public material: no client or employer work, no private code or documents, no personal data, no secrets. Third-party standards and books are summarised and linked, never copied in full.

## License

| What | License |
|---|---|
| Code: `*.mjs`, `*.js`, `*.ts` and other scripts, including checks, runners and harnesses | [AGPL-3.0-or-later](LICENSES/AGPL-3.0-or-later.txt) |
| Everything else: backgrounds, assignments, rubrics, logs, docs, token JSON | [CC BY-NC-SA 4.0](LICENSES/CC-BY-NC-SA-4.0.txt) |

You may use, adapt and share the backgrounds for non-commercial purposes with attribution, under the same license. Commercial use of the content, or use of the code under terms other than the AGPL, needs a separate commercial license: open an issue or contact the maintainer ([@izmno](https://github.com/izmno)). See [LICENSE.md](LICENSE.md).

Outside contributions are not accepted yet: they will need a contributor licence agreement so they can be included in commercial licenses. Until then, please open an issue.
