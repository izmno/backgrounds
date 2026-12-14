#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Packs a whole batch into one archive for inspection after the fact.
//
//   node eval/archive.mjs runs/<timestamp>      -> runs/<timestamp>.tar.gz
//
// Run it after grade.mjs and report.mjs. It writes LAYOUT.md into the batch,
// refuses to pack if any API key from the environment or .env appears in a
// file, then archives the folder as it is.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
if (existsSync(join(repoRoot, ".env"))) process.loadEnvFile(join(repoRoot, ".env"));

const runDir = process.argv[2] && resolve(process.argv[2]);
if (!runDir || !existsSync(join(runDir, "runs.json"))) {
  console.error("Usage: node eval/archive.mjs runs/<timestamp>");
  process.exit(2);
}

const walk = (dir) => readdirSync(dir).flatMap((e) => {
  const p = join(dir, e);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

writeFileSync(join(runDir, "LAYOUT.md"), `# Batch layout

- \`runs.json\`: run configuration and one result per run.
- \`grades.json\`, \`report.md\`: grading results and the rendered report (if grading ran).
- \`.skills/<background>/\`: the exact background skill the background arm got.
- \`grading/\`: every grader call, with the exact request (prompt, schema, settings) and the raw response, reasoning included.
- \`<background>__<assignment>/<arm>/r<n>/\`: one agent run.
  - \`meta.json\`: model, reasoning, exit code, duration, git trees of background and assignment, image id.
  - \`work/\`: the working directory after the run: \`ASSIGNMENT.md\`, the inputs and everything the agent wrote.
  - \`out/transcript.jsonl\`: Hermes stream-json events (tool calls and results, final answer, token totals).
  - \`out/session.json\`: totals from Hermes's session store: tokens, reasoning tokens, cost.
  - \`out/hermes/state/messages.jsonl\`: every message in full, with the agent's reasoning text, tool calls and full tool output.
  - \`out/hermes/state/*.jsonl\`: the rest of Hermes's session store (system prompt, session rows, usage).
  - \`out/hermes/logs/\`, \`out/hermes/config.yaml\`: Hermes's logs and the config it ran with.
  - \`stdout.log\`, \`stderr.log\`: the container's output.
`);

// Never ship a key: check every file for the value of any *_API_KEY we know.
const secrets = Object.entries(process.env).filter(([k, v]) => k.endsWith("_API_KEY") && v && v.length >= 8).map(([, v]) => v);
const files = walk(runDir);
const leaks = files.filter((f) => { const t = readFileSync(f, "latin1"); return secrets.some((s) => t.includes(s)); });
if (leaks.length) {
  console.error(`Refusing to archive: an API key appears in\n${leaks.map((f) => `  ${relative(runDir, f)}`).join("\n")}`);
  process.exit(1);
}

const target = `${runDir}.tar.gz`;
execFileSync("tar", ["-czf", target, "-C", dirname(runDir), basename(runDir)]);
const mb = (statSync(target).size / 1e6).toFixed(1);
const shown = relative(process.cwd(), target).startsWith("..") ? target : relative(process.cwd(), target);
console.log(`Wrote ${shown} (${files.length} files, ${mb} MB; checked for ${secrets.length} API key(s)).`);
