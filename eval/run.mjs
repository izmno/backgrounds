#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Runs test assignments in a plain agent and in an agent with a background,
// each run in its own throwaway container whose only way out is an egress
// proxy that allows OpenRouter's API only.
//
//   node eval/run.mjs setup                      build images, network and proxy
//   node eval/run.mjs probe [background]         print what a run container can see
//   node eval/run.mjs run [options]              run the matrix
//     --assignments designer/d1-review-form,...  default: every assignment
//     --repeats 3  --model z-ai/glm-5.3-flash  --reasoning medium  --parallel 4
//     --max-turns 60  --run-budget 900  --out runs/<timestamp>
//     --provider z-ai   OpenRouter provider every model call must use ("any" to
//                       let OpenRouter route); default z-ai for z-ai/ models
//     --stale-timeout 300  seconds Hermes waits on a silent stream before it
//                       kills the call (Hermes's own default is 60)
//     --resume runs/<timestamp>  finish an interrupted or partly failed batch:
//                       keep runs that exited 0, redo the rest, same settings
//   node eval/run.mjs teardown                   stop the proxy, remove the network
//
// Needs OPENROUTER_API_KEY for `run`, from the environment or the repo's .env.

import { execFileSync, spawn } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
if (existsSync(join(repoRoot, ".env"))) process.loadEnvFile(join(repoRoot, ".env"));
const evalDir = join(repoRoot, "eval");
const IMAGE = "bg-eval-hermes";
const PROXY_IMAGE = "bg-eval-proxy";
const PROXY = "bg-eval-proxy";
const NET = "bg-eval-internal";

const sh = (cmd, args, opts = {}) => execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], ...opts }).trim();
const docker = (...args) => sh("docker", args);
const tryDocker = (...args) => { try { return docker(...args); } catch { return null; } };

function parseArgs(argv) {
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) opts[argv[i].slice(2)] = argv[i + 1]?.startsWith("--") || argv[i + 1] === undefined ? true : argv[++i];
    else (opts._ ??= []).push(argv[i]);
  }
  return opts;
}

// ---------------------------------------------------------------- setup

function setup() {
  console.log("Building eval image (base: hermes-agent:v1.0.3)...");
  docker("build", "-t", IMAGE, join(evalDir, "docker"));
  console.log("Building egress proxy image...");
  docker("build", "-t", PROXY_IMAGE, join(evalDir, "docker", "proxy"));
  if (!tryDocker("network", "inspect", NET)) docker("network", "create", "--internal", NET);
  // Recreate the proxy so it always runs the allowlist just built into its image.
  tryDocker("rm", "-f", PROXY);
  docker("run", "-d", "--name", PROXY, "--restart", "unless-stopped", "--network", "bridge", PROXY_IMAGE);
  docker("network", "connect", NET, PROXY);
  console.log(`Ready: network ${NET} (internal), proxy ${PROXY} allows ${readFileSync(join(evalDir, "docker/proxy/allowlist"), "utf8").trim()}`);
}

function teardown() {
  tryDocker("rm", "-f", PROXY);
  tryDocker("network", "rm", NET);
  console.log("Removed proxy and network.");
}

// ---------------------------------------------------------------- containers

function buildSkill(background) {
  sh("node", [join(evalDir, "build-skill.mjs"), background]);
  return join(evalDir, ".build", "skills", background);
}

function containerArgs({ work, out, skill, name, runBudget, orProvider, staleTimeout }) {
  const args = [
    "run", "--rm", "--init", "--name", name,
    "--network", NET,
    "-e", `HTTPS_PROXY=http://${PROXY}:8888`, "-e", `HTTP_PROXY=http://${PROXY}:8888`,
    "-e", `https_proxy=http://${PROXY}:8888`, "-e", `http_proxy=http://${PROXY}:8888`,
    // By name only: docker copies the value from this process, so the key never appears in argv.
    "-e", "OPENROUTER_API_KEY",
    ...(runBudget ? ["-e", `RUN_BUDGET_SECONDS=${runBudget}`] : []),
    ...(orProvider ? ["-e", `OPENROUTER_PROVIDER=${orProvider}`] : []),
    // Some providers send nothing while the model reasons at length; Hermes kills a stream
    // that is silent for this long and gives up after a few such attempts.
    ...(staleTimeout ? ["-e", `HERMES_STREAM_STALE_TIMEOUT=${staleTimeout}`] : []),
    "--memory", "4g", "--cpus", "2", "--pids-limit", "512",
    "-v", `${work}:/work`, "-v", `${out}:/out`,
  ];
  if (skill) args.push("-v", `${skill}:/skill:ro`);
  args.push(IMAGE);
  return args;
}

function probe(background) {
  const tmp = join(evalDir, ".build", "probe");
  mkdirSync(join(tmp, "work"), { recursive: true });
  mkdirSync(join(tmp, "out"), { recursive: true });
  writeFileSync(join(tmp, "work", "ASSIGNMENT.md"), "probe\n");
  const skill = background ? buildSkill(background) : null;
  const args = containerArgs({ work: join(tmp, "work"), out: join(tmp, "out"), skill, name: `bg-eval-probe-${process.pid}` });
  console.log(sh("docker", [...args, "--probe"]));
}

// ---------------------------------------------------------------- matrix

function listAssignments() {
  const root = join(repoRoot, "assignments");
  if (!existsSync(root)) return [];
  return readdirSync(root)
    .filter((bg) => statSync(join(root, bg)).isDirectory())
    .flatMap((bg) => readdirSync(join(root, bg))
      .filter((id) => existsSync(join(root, bg, id, "assignment.md")))
      .map((id) => `${bg}/${id}`));
}

function gitInfo(path) {
  try {
    const tree = sh("git", ["-C", repoRoot, "rev-parse", `HEAD:${path}`]);
    const dirty = sh("git", ["-C", repoRoot, "status", "--porcelain", "--", path]) !== "";
    return { tree, dirty, commit: sh("git", ["-C", repoRoot, "rev-parse", "HEAD"]) };
  } catch {
    return { tree: null, dirty: true, commit: null };
  }
}

function runOne(job) {
  return new Promise((resolveJob) => {
    const { assignment, arm, rep, outRoot, opts } = job;
    const [background] = assignment.split("/");
    const dir = join(outRoot, assignment.replace("/", "__"), arm, `r${rep}`);
    const work = join(dir, "work");
    const out = join(dir, "out");
    mkdirSync(work, { recursive: true });
    mkdirSync(out, { recursive: true });
    const src = join(repoRoot, "assignments", assignment);
    // Only the prompt and the inputs enter the container; grading.md never does.
    cpSync(join(src, "assignment.md"), join(work, "ASSIGNMENT.md"));
    if (existsSync(join(src, "inputs"))) cpSync(join(src, "inputs"), work, { recursive: true });

    const skill = arm === "background" ? join(outRoot, ".skills", background) : null;
    const name = `bg-eval-${process.pid}-${assignment.replace(/[^a-z0-9]/g, "-")}-${arm}-${rep}`;
    const args = [
      ...containerArgs({ work, out, skill, name, runBudget: opts.runBudget, orProvider: opts.orProvider, staleTimeout: opts.staleTimeout }),
      "--provider", "openrouter", "--model", opts.model, "--reasoning", opts.reasoning,
      "--max-turns", String(opts.maxTurns),
    ];
    const started = Date.now();
    const child = spawn("docker", args, { stdio: ["ignore", "pipe", "pipe"] });
    let stderr = "";
    let stdout = "";
    child.stdout.on("data", (d) => { stdout += d; });
    child.stderr.on("data", (d) => { stderr += d; });
    child.on("close", (code) => {
      const meta = {
        assignment, arm, rep, provider: "openrouter", openrouterProvider: opts.orProvider ?? "any", staleTimeout: opts.staleTimeout,
        model: opts.model, reasoning: opts.reasoning, exitCode: code,
        durationSec: Math.round((Date.now() - started) / 1000),
        background: arm === "background" ? { name: background, ...gitInfo(`backgrounds/${background}`) } : null,
        assignmentGit: gitInfo(`assignments/${assignment}`),
        hermesImage: tryDocker("image", "inspect", "--format", "{{.Id}}", IMAGE),
      };
      writeFileSync(join(dir, "meta.json"), JSON.stringify(meta, null, 2));
      if (stderr) writeFileSync(join(dir, "stderr.log"), stderr);
      if (stdout) writeFileSync(join(dir, "stdout.log"), stdout);
      console.log(`${code === 0 ? "ok  " : "FAIL"} ${assignment} ${arm} r${rep} (${meta.durationSec}s)`);
      resolveJob(meta);
    });
  });
}

async function run(opts) {
  if (!process.env.OPENROUTER_API_KEY) {
    console.error("OPENROUTER_API_KEY is not set (environment or .env).");
    process.exit(2);
  }
  if (!tryDocker("container", "inspect", "--format", "{{.State.Running}}", PROXY)?.includes("true")) {
    console.error(`Proxy ${PROXY} is not running: run \`node eval/run.mjs setup\` first.`);
    process.exit(2);
  }
  // --resume reuses the batch's recorded settings and keeps every run that exited 0.
  const resumeRoot = opts.resume ? resolve(String(opts.resume)) : null;
  const saved = resumeRoot && existsSync(join(resumeRoot, "batch.json")) ? JSON.parse(readFileSync(join(resumeRoot, "batch.json"), "utf8")) : null;
  if (resumeRoot && !existsSync(resumeRoot)) { console.error(`--resume: ${resumeRoot} not found`); process.exit(2); }
  if (saved) opts = { ...opts, ...saved.opts };
  const assignments = opts.assignments ? String(opts.assignments).split(",") : listAssignments();
  if (!assignments.length) {
    console.error("No assignments found under assignments/<background>/<id>/assignment.md");
    process.exit(2);
  }
  const cfg = {
    model: opts.model ?? "z-ai/glm-5.3-flash",
    reasoning: opts.reasoning ?? "medium",
    maxTurns: Number(opts["max-turns"] ?? 60),
    runBudget: Number(opts["run-budget"] ?? 900),
    staleTimeout: Number(opts["stale-timeout"] ?? 300),
  };
  // Open-weights models are served by many OpenRouter providers at different
  // quantizations; pin one so every call in the batch hits the same deployment.
  const orProvider = String(opts.provider ?? (cfg.model.startsWith("z-ai/") ? "z-ai" : "any"));
  if (!/^[a-z0-9][a-z0-9/._-]*$/i.test(orProvider)) { console.error(`Bad --provider ${orProvider}`); process.exit(2); }
  cfg.orProvider = orProvider === "any" ? null : orProvider;
  const repeats = Number(opts.repeats ?? 3);
  const parallel = Number(opts.parallel ?? 4);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const outRoot = resumeRoot ?? resolve(opts.out ?? join(repoRoot, "runs", stamp));
  mkdirSync(outRoot, { recursive: true });
  if (!saved) writeFileSync(join(outRoot, "batch.json"), JSON.stringify({ opts: { ...opts, resume: undefined, _: undefined } }, null, 2));

  // Snapshot each background's skill once, so every run in this batch uses the same one
  // (a resumed batch keeps its snapshot).
  for (const bg of new Set(assignments.map((a) => a.split("/")[0]))) {
    if (resumeRoot && existsSync(join(outRoot, ".skills", bg, "SKILL.md"))) continue;
    sh("node", [join(evalDir, "build-skill.mjs"), bg, join(outRoot, ".skills")]);
  }

  const all = assignments.flatMap((assignment) =>
    ["baseline", "background"].flatMap((arm) =>
      Array.from({ length: repeats }, (_, i) => ({ assignment, arm, rep: i + 1, outRoot, opts: cfg }))));
  const dirOf = (j) => join(outRoot, j.assignment.replace("/", "__"), j.arm, `r${j.rep}`);
  const metaOf = (j) => { try { return JSON.parse(readFileSync(join(dirOf(j), "meta.json"), "utf8")); } catch { return null; } };
  const results = [];
  const jobs = [];
  for (const j of all) {
    const m = resumeRoot ? metaOf(j) : null;
    if (m?.exitCode === 0) results.push(m);
    else { if (resumeRoot) rmSync(dirOf(j), { recursive: true, force: true }); jobs.push(j); }
  }
  if (resumeRoot) console.log(`Resuming ${relative(repoRoot, outRoot)}: keeping ${results.length} finished runs.`);
  console.log(`${jobs.length} runs -> ${relative(repoRoot, outRoot)} (model ${cfg.model} via ${cfg.orProvider ?? "any provider"}, reasoning ${cfg.reasoning}, ${parallel} in parallel)`);

  // A Mac that sleeps freezes the containers mid-request and every open run fails on wake:
  // keep it awake (idle and system sleep) until this process exits. A closed lid on battery
  // still sleeps.
  if (process.platform === "darwin" && jobs.length) {
    try { spawn("caffeinate", ["-i", "-s", "-w", String(process.pid)], { stdio: "ignore", detached: true }).unref(); } catch { /* not fatal */ }
  }
  const queue = [...jobs];
  await Promise.all(Array.from({ length: parallel }, async () => {
    while (queue.length) results.push(await runOne(queue.shift()));
  }));
  writeFileSync(join(outRoot, "runs.json"), JSON.stringify({ config: { ...cfg, repeats }, results }, null, 2));
  const failed = results.filter((r) => r.exitCode !== 0).length;
  console.log(`Done: ${results.length - failed} ok, ${failed} failed. Grade with: node eval/grade.mjs ${relative(repoRoot, outRoot)}`);
}

// ---------------------------------------------------------------- main

const [cmd, ...rest] = process.argv.slice(2);
const opts = parseArgs(rest);
switch (cmd) {
  case "setup": setup(); break;
  case "teardown": teardown(); break;
  case "probe": probe(opts._?.[0]); break;
  case "run": await run(opts); break;
  default:
    console.error("Usage: node eval/run.mjs setup|probe [background]|run [options]|teardown");
    process.exit(2);
}
