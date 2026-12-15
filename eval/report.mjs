#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Renders runs/<timestamp>/grades.json as runs/<timestamp>/report.md, or with
// --name <label> grades-<label>.json as report-<label>.md.
//
//   node eval/report.mjs runs/<timestamp> [--name <label>]

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const runDir = process.argv[2];
const nameAt = process.argv.indexOf("--name");
const NAME = nameAt === -1 ? null : process.argv[nameAt + 1];
const suffix = NAME ? `-${NAME}` : "";
if (!runDir || !existsSync(join(runDir, `grades${suffix}.json`))) {
  console.error("Usage: node eval/report.mjs runs/<timestamp> [--name label]");
  process.exit(2);
}
const g = JSON.parse(readFileSync(join(runDir, `grades${suffix}.json`), "utf8"));
const notesKind = (assignment) => {
  // Map item ids to covered/general from the grading notes table.
  const md = readFileSync(join(new URL("..", import.meta.url).pathname, "assignments", assignment, "grading.md"), "utf8");
  const kinds = {};
  for (const m of md.matchAll(/^\|\s*([FE]\d+)\s*\|.*?\|\s*(covered|general)[^|]*\|[^|]*\|\s*$/gim)) kinds[m[1]] = m[2].toLowerCase();
  return kinds;
};

// The assignment's split (train | validation | test) from its meta.yaml, if any.
const splitOf = (assignment) => {
  const f = join(new URL("..", import.meta.url).pathname, "assignments", assignment, "meta.yaml");
  return existsSync(f) ? (readFileSync(f, "utf8").match(/^split:\s*(\w+)/m)?.[1] ?? "unknown") : "unknown";
};

const mean = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : NaN);
const pct = (x) => (Number.isNaN(x) ? "–" : `${Math.round(x * 100)}%`);
const num = (x, d = 1) => (Number.isNaN(x) ? "–" : x.toFixed(d));

const lines = [];
lines.push(`# Eval report`, "");
const graderCost = [...g.runs.map((r) => r.assessment?.usage?.cost), ...(g.pairs ?? []).flatMap((p) => p.judgements.map((j) => j.usage?.cost))]
  .filter((x) => typeof x === "number").reduce((a, b) => a + b, 0);
const who = (x) => `${x.model}${x.provider ? ` via ${x.provider}` : ""} (reasoning ${x.effort})`;
const pairGrader = g.grader?.pairs;
const pairsDiffer = pairGrader && (pairGrader.model !== g.grader.model || pairGrader.provider !== g.grader.provider);
const graderLine = !g.grader ? "grader none (hard checks only)"
  : pairsDiffer ? `checklists graded by ${who(g.grader)}, pairs by ${who(pairGrader)}, $${graderCost.toFixed(2)}`
  : `grader ${who(g.grader)}, $${graderCost.toFixed(2)}`;
lines.push(`Graded ${g.gradedAt} · agent model ${g.runConfig?.model}${g.runConfig?.orProvider ? ` via ${g.runConfig.orProvider}` : ""} (reasoning ${g.runConfig?.reasoning ?? "default"}) · ${g.runConfig?.repeats} repeats · ${graderLine}`, "");

const summary = [];
for (const assignment of Object.keys(g.assignments)) {
  const kinds = notesKind(assignment);
  const runs = g.runs.filter((r) => r.assignment === assignment);
  const pairs = g.pairs.filter((p) => p.assignment === assignment);
  const wins = { background: 0, baseline: 0, tie: 0, error: 0 };
  for (const p of pairs) wins[p.winner]++;
  const split = splitOf(assignment);
  summary.push({ assignment, split, wins, n: pairs.length });

  lines.push(`## ${assignment}${split !== "train" ? ` (${split})` : ""}`, "");
  if (pairs.length) {
    lines.push(`**Blind pairwise:** background wins ${wins.background}, baseline wins ${wins.baseline}, ties ${wins.tie}${wins.error ? `, errors ${wins.error}` : ""} (of ${pairs.length}; each pair judged in both orders, a flip is a tie).`, "");
  }

  lines.push("| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |");
  lines.push("|---|---|---|---|---|---|---|---|---|---|---|---|");
  for (const arm of ["baseline", "background"]) {
    const rs = runs.filter((r) => r.arm === arm);
    const assessed = rs.filter((r) => r.assessment && !r.assessment.error);
    const share = (kind) => mean(assessed.map((r) => {
      const items = r.assessment.items.filter((i) => kinds[i.id] === kind);
      return items.length ? items.filter((i) => i.found).length / items.length : NaN;
    }).filter((x) => !Number.isNaN(x)));
    const fp = mean(assessed.map((r) => r.assessment.false_positives.length));
    const rf = mean(assessed.map((r) => r.assessment.red_flags.length));
    const sc = (k) => mean(pairs.flatMap((p) => p.judgements.filter((j) => !j.error).map((j) => (j.order === "baseline=A") === (arm === "baseline") ? j.scores.A[k] : j.scores.B[k])));
    const opened = rs.map((r) => r.transcript?.backgroundFilesOpened?.length ?? 0);
    const tokens = mean(rs.map((r) => r.transcript?.tokens?.total).filter((x) => typeof x === "number"));
    const time = mean(rs.map((r) => r.durationSec).filter((x) => typeof x === "number"));
    const reasoning = mean(rs.map((r) => r.transcript?.session?.reasoningTokens).filter((x) => typeof x === "number"));
    const cost = rs.map((r) => r.transcript?.session?.costUsd).filter((x) => typeof x === "number");
    lines.push(`| ${arm} | ${rs.filter((r) => r.exitCode === 0).length}/${rs.length} | ${pct(share("covered"))} | ${pct(share("general"))} | ${num(fp)} | ${num(rf)} | ${["correctness", "completeness", "judgement", "actionability"].map((k) => num(sc(k))).join(" / ")} | ${arm === "background" ? opened.join(", ") : "–"} | ${Number.isNaN(tokens) ? "–" : Math.round(tokens)} | ${Number.isNaN(reasoning) ? "–" : Math.round(reasoning)} | ${cost.length ? `$${cost.reduce((a, b) => a + b, 0).toFixed(3)}` : "–"} | ${Number.isNaN(time) ? "–" : `${Math.round(time)}s`} |`);
  }
  lines.push("");

  const checks = runs.flatMap((r) => Object.entries(r.hard.checks).map(([k, v]) => ({ arm: r.arm, rep: r.rep, k, v })));
  const missing = runs.flatMap((r) => Object.entries(r.hard.deliverables).filter(([, ok]) => !ok).map(([d]) => `${r.arm} r${r.rep}: ${d}`));
  if (checks.length || missing.length) {
    lines.push("**Hard checks:**", "");
    for (const c of checks) lines.push(`- ${c.arm} r${c.rep} ${c.k}: ${c.v.pass ? "pass" : "fail"}${c.v.formatSignalOnly ? " (format signal only)" : ""}${c.v.details?.length ? ` — ${c.v.details.slice(0, 3).join("; ")}` : ""}`);
    for (const m of missing) lines.push(`- missing deliverable: ${m}`);
    lines.push("");
  }

  for (const p of pairs) {
    const j = p.judgements.find((x) => !x.error);
    if (j) lines.push(`- r${p.rep}: **${p.winner}**. ${j.reasons.replace(/\s+/g, " ").slice(0, 400)}`);
  }
  lines.push("");
}

const tally = (xs) => xs.reduce((s, x) => ({ bg: s.bg + x.wins.background, base: s.base + x.wins.baseline, tie: s.tie + x.wins.tie, n: s.n + x.n }), { bg: 0, base: 0, tie: 0, n: 0 });
const total = tally(summary);
const bySplit = [...new Set(summary.map((x) => x.split))].sort().map((sp) => ({ sp, t: tally(summary.filter((x) => x.split === sp)) }));
const won = (s) => s.n && s.wins.background > s.wins.baseline && s.wins.background >= s.n / 2;
const verdict = summary.filter(won).length;
lines.splice(4, 0,
  "## Summary", "",
  `Across ${total.n} pairs: background wins ${total.bg}, baseline wins ${total.base}, ties ${total.tie}. The background arm clearly won ${verdict} of ${summary.length} assignments (won more pairs than it lost, and at least half).`, "",
  ...(bySplit.length > 1 ? [bySplit.map(({ sp, t }) => `${sp}: background ${t.bg}, baseline ${t.base}, ties ${t.tie} (of ${t.n})`).join(" · ") + ". Validation assignments were not used to tune the backgrounds.", ""] : []),
  "| Assignment | Split | Background | Baseline | Tie |", "|---|---|---|---|---|",
  ...summary.map((x) => `| ${x.assignment} | ${x.split} | ${x.wins.background} | ${x.wins.baseline} | ${x.wins.tie}${x.wins.error ? ` (+${x.wins.error} error)` : ""} |`), "",
  "Read the transcripts of any assignment where the background didn't win: did the agent open the background files listed, and did it follow them?", "");

writeFileSync(join(runDir, `report${suffix}.md`), lines.join("\n"));
console.log(lines.join("\n"));
