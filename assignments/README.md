# Test assignments

Assignments used to train and grade backgrounds and proficiencies. Each one runs in a plain agent and in an agent with the unit under test; a grader compares the work blind. See `eval/README.md` for how to run them, and `node eval/loop.mjs <slug>` for one training iteration.

Every background and proficiency has a folder here with the same slug, even before it has assignments. Roles have none: an assignment may describe the work of a role, but it belongs to the background or proficiency whose competencies it tests.

```
assignments/<background-or-proficiency>/<id>/
  assignment.md   the prompt, identical for both arms; never mentions the background
  inputs/         files copied into the agent's working directory (optional)
  grading.md      for the grader only; never enters an agent's container
  meta.yaml       competencies tested, level, archetype and split (see competencies/README.md)
```

Rules:

- Write `grading.md` before the first run, and don't change it after seeing outputs. If it must change, bump the assignment id.
- Review assignments contain planted flaws. Mark each flaw as **covered** (the background states the rule) or **general** (only general expertise catches it). If the background arm wins only on covered flaws, the background works as a checklist, not as judgement.
- Inputs are synthetic. No client or employer material, no real personal data, no real company's records.
- Facts about the world (laws, standards, research results) are real and cited in `grading.md`, with the date they were checked.
- Every assignment says exactly which file(s) to write, so outputs look the same in both arms.
- Tie every assignment to the background's competency map in `competencies/<slug>.md` with `meta.yaml`, and add it to the map's coverage table.
