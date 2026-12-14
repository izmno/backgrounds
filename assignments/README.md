# Test assignments

Assignments used to train and grade backgrounds. Each one runs in a plain agent and in an agent with the background; a grader compares the work blind. See `eval/README.md` for how to run them.

```
assignments/<background>/<id>/
  assignment.md   the prompt, identical for both arms; never mentions the background
  inputs/         files copied into the agent's working directory (optional)
  grading.md      for the grader only; never enters an agent's container
  meta.yaml       competencies tested, level, archetype and split (see competencies/README.md)
```

Rules:

- Write `grading.md` before the first run, and don't change it after seeing outputs. If it must change, bump the assignment id.
- Review assignments contain planted flaws. Mark each flaw as **covered** (the background states the rule) or **general** (only general expertise catches it). If the background arm wins only on covered flaws, the background works as a checklist, not as judgement.
- Inputs are synthetic. No client or employer material, no real personal data.
- Every assignment says exactly which file(s) to write, so outputs look the same in both arms.
- Tie every assignment to the background's competency map in `competencies/<background>.md` with `meta.yaml`, and add it to the map's coverage table.
