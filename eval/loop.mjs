#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// One training iteration for one background or proficiency: run, grade, report,
// draft the findings that drive the next change, and log the score.
//
//   node eval/loop.mjs <unit> [--split train|validation|all] [--repeats 3] [--dry-run]
//                      [--model m] [--grader m] [--pair-model m] [--parallel 4]
//
//   node eval/loop.mjs status            one line per background and proficiency: assignments per split, last score
//
// What an iteration does:
//   1. Picks the unit's assignments in the split (default: train).
//   2. Runs them in both arms (baseline and with the unit) via eval/run.mjs.
//   3. Grades them blind via eval/grade.mjs and renders report.md via eval/report.mjs.
//   4. Writes runs/<timestamp>/findings.md: every planted flaw or expectation the unit's
//      arm missed, grouped by competency, with the grader's evidence. That is the input
//      for the next change to the unit (by a person today; by a patch proposer later).
//   5. Appends one line to runs/scoreboard.jsonl: unit version (git tree), pairwise
//      result, recall per arm, and what the iteration cost. That file is how
//      improvement over time, and its price, is tracked.
//
// Roles have no loop: findings from work in a role go to its backgrounds or proficiencies.
// Needs Docker and OPENROUTER_API_KEY, like eval/run.mjs, except with --dry-run.

import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { loadCatalogue, resolveUnit } from "./catalogue.mjs";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const evalDir = join(repoRoot, "eval");
const SCOREBOARD = join(repoRoot, "runs", "scoreboard.jsonl");

const argv = process.argv.slice(2);
const flag = (name, dflt) => {
  const i = argv.indexOf(`--${name}`);
  if (i === -1) return dflt;
  const v = argv[i + 1];
  return v === undefined || v.startsWith("--") ? true : v;
};
const positional = argv.filter((a, i) => !a.startsWith("--") && !(argv[i - 1]?.startsWith("--") && !["--dry-run"].includes(argv[i - 1])));

function assignmentsOf(slug) {
  const dir = join(repoRoot, "assignments", slug);
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(dir, d.name, "assignment.md")))
    .map((d) => {
      const metaFile = join(dir, d.name, "meta.yaml");
      const meta = existsSync(metaFile) ? YAML.parse(readFileSync(metaFile, "utf8")) ?? {} : {};
      return { id: `${slug}/${d.name}`, split: meta.split ?? "train", competencies: meta.competencies ?? [], meta };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}

function scoreboard() {
  if (!existsSync(SCOREBOARD)) return [];
  return readFileSync(SCOREBOARD, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
}

function status() {
  const cat = loadCatalogue();
  const board = scoreboard();
  const rows = [...cat.backgrounds.map((b) => ({ ...b, kind: "background" })), ...cat.proficiencies.map((x) => ({ ...x, kind: "proficiency" }))].map((u) => {
    const as = assignmentsOf(u.slug);
    const by = (s) => as.filter((a) => a.split === s).length;
    const last = board.filter((l) => l.unit === u.slug).at(-1);
    const score = last ? `${last.date.slice(0, 10)}: wins ${last.pairs.background}-${last.pairs.baseline}-${last.pairs.tie}, $${(last.cost.agents + last.cost.grader).toFixed(2)}` : "never run";
    return `${u.kind.padEnd(11)} ${u.slug.padEnd(32)} ${String(u.status).padEnd(5)} train ${by("train")} · validation ${by("validation")} · ${score}`;
  });
  console.log(rows.join("\n"));
}

const sh = (args) => execFileSync("node", args, { cwd: repoRoot, stdio: "inherit" });
const gitTree = (path) => { try { return execFileSync("git", ["-C", repoRoot, "rev-parse", `HEAD:${path}`], { encoding: "utf8" }).trim(); } catch { return null; } };
const gitDirty = (path) => { try { return execFileSync("git", ["-C", repoRoot, "status", "--porcelain", "--", path], { encoding: "utf8" }).trim() !== ""; } catch { return true; } };

/** Missed items for the unit's arm, grouped by competency, from grades.json. */
function findings(runDir, unitSlug, picked) {
  const g = JSON.parse(readFileSync(join(runDir, "grades.json"), "utf8"));
  const lines = [`# Findings: ${unitSlug}`, "", `Draft from \`${relative(repoRoot, runDir)}/grades.json\`. Each line is a planted flaw or expectation that the arm with the ${unitSlug} unit missed in at least one repeat. Before changing the unit, find the root cause in the transcript: not loaded, loaded but not applied, applied and wrong, missing, checklist effect, grader wrong, or model limit. Fix the class of problem in the unit; never mention the assignment.`, ""];
  const byComp = {};
  for (const a of picked) {
    const runs = g.runs.filter((r) => r.assignment === a.id && r.arm === "background" && r.assessment && !r.assessment.error);
    const base = g.runs.filter((r) => r.assignment === a.id && r.arm === "baseline" && r.assessment && !r.assessment.error);
    const ids = [...new Set(runs.flatMap((r) => r.assessment.items.map((i) => i.id)))];
    for (const id of ids) {
      const misses = runs.filter((r) => r.assessment.items.find((i) => i.id === id && !i.found));
      if (!misses.length) continue;
      const baseFound = base.filter((r) => r.assessment.items.find((i) => i.id === id && i.found)).length;
      const comp = a.competencies[0] ?? "untagged";
      (byComp[comp] ??= []).push(`- **${a.id} ${id}**: missed in ${misses.length}/${runs.length} repeats (baseline found it in ${baseFound}/${base.length}). ${misses[0].assessment.items.find((i) => i.id === id).evidence}`);
    }
    for (const r of runs) for (const f of r.assessment.red_flags ?? []) (byComp[a.competencies[0] ?? "untagged"] ??= []).push(`- **${a.id} red flag (r${r.rep})**: ${f}`);
  }
  const comps = Object.keys(byComp).sort();
  if (!comps.length) lines.push("Nothing missed. Consider harder items: an assignment every arm passes no longer teaches anything.");
  for (const c of comps) lines.push(`## ${c}`, "", ...byComp[c], "");
  writeFileSync(join(runDir, "findings.md"), lines.join("\n") + "\n");
  return g;
}

function logScore(runDir, unitSlug, unitPath, g, picked) {
  const pairs = { background: 0, baseline: 0, tie: 0, error: 0 };
  for (const p of g.pairs ?? []) pairs[p.winner] = (pairs[p.winner] ?? 0) + 1;
  const recall = (arm) => {
    const rs = g.runs.filter((r) => r.arm === arm && r.assessment && !r.assessment.error);
    const items = rs.flatMap((r) => r.assessment.items);
    return items.length ? +(items.filter((i) => i.found).length / items.length).toFixed(3) : null;
  };
  const agents = g.runs.map((r) => r.transcript?.session?.costUsd).filter((x) => typeof x === "number").reduce((a, b) => a + b, 0);
  const grader = [...g.runs.map((r) => r.assessment?.usage?.cost), ...(g.pairs ?? []).flatMap((p) => p.judgements.map((j) => j.usage?.cost))]
    .filter((x) => typeof x === "number").reduce((a, b) => a + b, 0);
  const line = {
    date: new Date().toISOString(), unit: unitSlug, run: relative(repoRoot, runDir),
    unitTree: gitTree(unitPath), unitDirty: gitDirty(unitPath),
    model: g.runConfig?.model, grader: g.grader?.model ?? null, pairGrader: g.grader?.pairs?.model ?? g.grader?.model ?? null,
    split: flag("split", "train"), assignments: picked.map((a) => a.id), repeats: g.runConfig?.repeats,
    pairs, recall: { baseline: recall("baseline"), background: recall("background") },
    cost: { agents: +agents.toFixed(4), grader: +grader.toFixed(4) },
  };
  appendFileSync(SCOREBOARD, JSON.stringify(line) + "\n");
  return line;
}

async function iterate(slug) {
  const unit = resolveUnit(slug);
  if (!unit) { console.error(`Unknown unit ${slug}.`); process.exit(2); }
  if (unit.kind === "role") {
    console.error(`${slug} is a role profile. Roles have no training loop: run the loop on its core background or a proficiency, and route findings there.`);
    process.exit(2);
  }
  const split = String(flag("split", "train"));
  const all = assignmentsOf(slug);
  const picked = split === "all" ? all : all.filter((a) => a.split === split);
  const repeats = Number(flag("repeats", 3));
  if (!picked.length) {
    console.log(`${slug}: nothing to run in split "${split}" (${all.length} assignment(s) in total). Write assignments under assignments/${slug}/ first; see assignments/README.md.`);
    return;
  }
  const runsTotal = picked.length * 2 * repeats;
  // Rough cost from the measured averages in the scoreboard, if there are any.
  const past = scoreboard().filter((l) => l.repeats && l.assignments?.length);
  const perRun = past.length ? past.reduce((s, l) => s + (l.cost.agents + l.cost.grader) / (l.assignments.length * 2 * l.repeats), 0) / past.length : null;
  console.log(`${slug} (${unit.kind}): ${picked.length} assignment(s) in "${split}" x 2 arms x ${repeats} repeats = ${runsTotal} agent runs, ${picked.length * repeats} blind pairs.`);
  console.log(perRun ? `Estimated cost from past iterations: about $${(perRun * runsTotal).toFixed(2)} (agents plus grader).` : "No past iterations in runs/scoreboard.jsonl to estimate cost from.");
  if (flag("dry-run", false)) { for (const a of picked) console.log(`  ${a.id} [${a.competencies.join(", ")}]`); return; }

  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const runDir = join(repoRoot, "runs", `${stamp}-${slug}`);
  const pass = (names) => names.flatMap((n) => (flag(n) && flag(n) !== true ? [`--${n}`, String(flag(n))] : []));
  sh([join(evalDir, "run.mjs"), "run", "--assignments", picked.map((a) => a.id).join(","), "--repeats", String(repeats), "--out", runDir, ...pass(["model", "parallel", "reasoning", "provider"])]);
  const graderArgs = flag("grader") && flag("grader") !== true ? ["--model", String(flag("grader"))] : [];
  sh([join(evalDir, "grade.mjs"), runDir, ...graderArgs, ...pass(["pair-model", "effort"])]);
  sh([join(evalDir, "report.mjs"), runDir]);
  const g = findings(runDir, slug, picked);
  const line = logScore(runDir, slug, relative(repoRoot, unit.dir), g, picked);
  console.log(`\nPairwise: unit wins ${line.pairs.background}, baseline wins ${line.pairs.baseline}, ties ${line.pairs.tie}. Recall: baseline ${line.recall.baseline}, with unit ${line.recall.background}. Cost: agents $${line.cost.agents.toFixed(2)}, grader $${line.cost.grader.toFixed(2)}.`);
  console.log(`Report: ${relative(repoRoot, join(runDir, "report.md"))}\nFindings: ${relative(repoRoot, join(runDir, "findings.md"))}\nScore logged to runs/scoreboard.jsonl`);
}

const cmd = positional[0];
if (!cmd) {
  console.error("Usage: node eval/loop.mjs <background|proficiency> [--split train|validation|all] [--repeats n] [--dry-run]\n       node eval/loop.mjs status");
  process.exit(2);
}
if (cmd === "status") status();
else await iterate(cmd);
