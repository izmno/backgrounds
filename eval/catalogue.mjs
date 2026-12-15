#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Keeps the catalogue (catalogue.yaml + roles/*.yaml) and the folders on disk in step.
//
//   node eval/catalogue.mjs check      exit 1 if anything is missing or inconsistent
//   node eval/catalogue.mjs scaffold   create missing folders and files from templates; never overwrites
//   node eval/catalogue.mjs tables     regenerate the generated tables in the catalogue READMEs
//   node eval/catalogue.mjs json       print the resolved catalogue (backgrounds, proficiencies, roles)
//
// Three kinds of unit:
//   background   backgrounds/<slug>/     a discipline's knowledge and judgement; trained
//   proficiency  proficiencies/<slug>/   working well in one medium and checking the output; trained
//   role         roles/<slug>.yaml       a manifest: core + supporting backgrounds + proficiencies; not trained
//
// "Trained" means the unit has a training loop: a competency map, an assignment bank,
// a place for findings to land, and eval/loop.mjs can run it. `check` verifies all of it.

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const p = (...xs) => join(repoRoot, ...xs);

// ---------------------------------------------------------------- load

export function loadCatalogue() {
  const cat = YAML.parse(readFileSync(p("catalogue.yaml"), "utf8"));
  const roles = existsSync(p("roles"))
    ? readdirSync(p("roles")).filter((f) => f.endsWith(".yaml")).sort().map((f) => ({ slug: f.replace(/\.yaml$/, ""), ...YAML.parse(readFileSync(p("roles", f), "utf8")) }))
    : [];
  const backgrounds = cat.backgrounds;
  const proficiencies = cat.proficiencies;
  for (const b of backgrounds) {
    b.coreFor = roles.filter((r) => r.core === b.slug).map((r) => r.slug);
    b.supports = roles.filter((r) => Object.keys(r.supporting ?? {}).includes(b.slug)).map((r) => r.slug);
  }
  for (const pr of proficiencies) {
    pr.usedBy = backgrounds.filter((b) => Object.keys(b.proficiencies ?? {}).includes(pr.slug)).map((b) => b.slug);
    pr.roles = roles.filter((r) => Object.keys(r.proficiencies ?? {}).includes(pr.slug)).map((r) => r.slug);
  }
  return { backgrounds, proficiencies, roles };
}

/** Where a unit lives, or null. Roles are not units with a loop. */
export function resolveUnit(slug) {
  if (existsSync(p("backgrounds", slug, "README.md"))) return { kind: "background", dir: p("backgrounds", slug) };
  if (existsSync(p("proficiencies", slug, "README.md"))) return { kind: "proficiency", dir: p("proficiencies", slug) };
  if (existsSync(p("roles", `${slug}.yaml`))) return { kind: "role", file: p("roles", `${slug}.yaml`) };
  return null;
}

// Files a unit needs for its training loop to exist.
export const LOOP_FILES = {
  background: (s) => [
    `backgrounds/${s}/README.md`, `backgrounds/${s}/principles/principles.md`, `backgrounds/${s}/principles/anti-patterns.md`,
    `backgrounds/${s}/critique/rubric.md`, `backgrounds/${s}/critique/log/README.md`,
    `competencies/${s}.md`, `assignments/${s}/README.md`,
  ],
  proficiency: (s) => [
    `proficiencies/${s}/README.md`, `proficiencies/${s}/practices.md`, `proficiencies/${s}/pitfalls.md`,
    `proficiencies/${s}/checks/README.md`, `proficiencies/${s}/log/README.md`,
    `competencies/${s}.md`, `assignments/${s}/README.md`,
  ],
};

const title = (slug) => {
  const special = { "it-and-business-systems": "IT and business systems", "sql-and-warehouse": "SQL and warehouse" };
  if (special[slug]) return special[slug];
  const s = slug.replace(/-/g, " ");
  return s[0].toUpperCase() + s.slice(1);
};
const list = (xs) => (xs.length ? xs.map((x) => `\`${x}\``).join(", ") : "none");
const roleLinks = (slugs, roles) => (slugs.length ? slugs.map((s) => `[${roles.find((r) => r.slug === s).name}](../../roles/${s}.yaml)`).join(", ") : "none");

const JURISDICTION = {
  eu: ["European Union", "EU regulations and directives that apply in every member state (for example GDPR, the Digital Services Act, the European Accessibility Act, the AI Act, consumer protection directives and EU VAT rules)."],
  be: ["Belgium (federal)", "Belgian federal law: the Code of Companies and Associations, accounting law and Belgian GAAP, the VAT Code and Peppol e-invoicing, employment and social security law, the Data Protection Authority, and the Code of Economic Law."],
  "be-flanders": ["Flanders (regional)", "Flemish rules, above all the language decree: an employer based in Flanders uses Dutch for employment relations and mandatory company documents. Also Flemish business support (VLAIO)."],
};

// ---------------------------------------------------------------- templates

function backgroundFiles(b, cat) {
  const s = b.slug;
  const profs = Object.entries(b.proficiencies ?? {}).map(([k, v]) => `\`${k}\` (${v})`).join(", ") || "none";
  const files = {};
  files["README.md"] = `# ${title(s)} background

${b.summary}.

**Status: stub.** The folders and the training loop exist; the knowledge does not yet. Build order: wave ${b.wave}. Do not rely on this background for real work until it reaches v0.

## Scope

- **Core background for:** ${roleLinks(b.coreFor, cat.roles)}.
- **Supporting background for:** ${roleLinks(b.supports, cat.roles)}. Those roles load only \`principles/\` and \`standards/\` by default.
- **Proficiencies it declares:** ${profs}. See [\`proficiencies/\`](../../proficiencies/README.md).
- **Gradeability:** ${b.gradeability}.
${b.modules ? `- **Modules:** ${b.modules.map((m) => `[\`${m}\`](modules/${m}/README.md)`).join(", ")}. A module loads only when a task calls for it.\n` : ""}${b.jurisdictions ? `- **Jurisdiction:** written for Belgium (Flanders) first. Each rule layer has its own file in [\`standards/jurisdictions/\`](standards/jurisdictions/), so another jurisdiction can be added next to it.\n` : ""}
## Research anchors

The canon this background starts from. Summarise and link; never copy.

${b.anchors.map((a) => `- ${a}`).join("\n")}

## How agents load this

| Role | Reads | Produces | Must not |
|---|---|---|---|
| Strategist | \`product/\`, \`brand/\`, \`principles/\`, \`references/\` | The brief in \`briefs/\` | Produce the deliverable before the brief is clear |
| Builder | The brief, \`system/\`, \`standards/\`, \`principles/anti-patterns.md\` | The deliverable, with a decision note | Skip the rationale |
| Critic | The brief, \`critique/rubric.md\`, \`principles/\`, \`standards/\`, check output | Check failures, scores with evidence, at most 5 fixes | Edit the work or invent rules |
| Human (maintainer) | Critic summaries | Choices, rejections with reasons, new rules | Fix what the builder should fix |

## Which file wins in a conflict

1. \`standards/\` hard requirements (law, mandatory standards) are gates: never overridden.
2. \`principles/anti-patterns.md\`: explicit rejections.
3. The brief's constraints for this task.
4. \`brand/\`: how this discipline's work should feel and sound here.
5. \`principles/principles.md\`: general trade-off rules.
6. \`system/\`: reusable building blocks, reused unless the brief justifies otherwise.
7. \`references/\` and general knowledge.

If a conflict cannot be resolved with these files, ask the human; do not invent a rule.
`;
  files["principles/principles.md"] = `# Principles

Four to six trade-off principles, each written as "X over Y" with one worked decision. None yet: this background is a stub. Principles come from research (v0) and from graded findings in the training loop, each with its source.
`;
  files["principles/anti-patterns.md"] = `# Anti-patterns

"Never do this" rules. Human rejections and repeated findings land here.

| Rule | Why | Example | Date | Decided by |
|---|---|---|---|---|
`;
  files["brand/README.md"] = `# Brand

What this discipline's work should feel and sound like: positioning, voice, expression. Empty until v0.
`;
  files["system/README.md"] = `# System

The fixed, reusable decisions and building blocks of the discipline: templates, components, patterns and vocabularies. Empty until v0.
`;
  files["product/README.md"] = `# Product

Who the work is for, their jobs, the domain model and vocabulary. Empty until v0.
`;
  files["references/gallery.md"] = `# References

Annotated sources and examples: what to take from each, and what not. Start from the research anchors in the [README](../README.md#research-anchors). Summarise in your own words and link; never copy copyrighted text.

| Source | What to take | What not to take | Checked |
|---|---|---|---|
`;
  files["standards/README.md"] = `# Standards

External standards, laws and platform rules this discipline follows or deliberately breaks. Every rule carries its source and the date it was last checked.${b.jurisdictions ? " Jurisdiction-specific rules go in [`jurisdictions/`](jurisdictions/), one file per layer." : ""}
`;
  for (const j of b.jurisdictions ?? []) {
    files[`standards/jurisdictions/${j}.md`] = `# ${JURISDICTION[j][0]}

${JURISDICTION[j][1]}

Rules for this background in this layer, each with its primary source and the date it was checked. Empty until v0. Legal and tax content is research, not advice: real decisions need a qualified professional in that jurisdiction.

| Rule | Applies when | Source | Checked |
|---|---|---|---|
`;
  }
  for (const m of b.modules ?? []) {
    files[`modules/${m}/README.md`] = `# ${title(s)}: ${title(m).toLowerCase()} module

Knowledge that applies only to ${m.replace(/-/g, " ")} work. Loads on demand, on top of the shared principles and standards of this background. Empty until this module is built.
`;
  }
  files["briefs/_template.md"] = `# Brief: <task>

- **Who is it for, and what job does it do?**
- **What does success look like, and how will it be measured?**
- **Constraints** (law, standards, budget, deadline, tools):
- **Principles in play** (and which wins if they conflict):
- **Out of scope:**
- **Open questions** (ask, don't invent):
`;
  files["critique/rubric.md"] = `# Critique rubric

| Criterion | Weight | How it is checked | Pass bar |
|---|---|---|---|

Gates must pass before judgement criteria are scored. Score judgement criteria 1-5. Empty until v0: the criteria come from the competency map in [\`competencies/${s}.md\`](../../../competencies/${s}.md).
`;
  files["critique/checks/README.md"] = `# Hard checks

Cheap, reliable checks that run before judgement, as scripts where possible. None yet.
`;
  files["critique/log/README.md"] = `# Critique log

Every critique, the fix, and the human verdict. This is the taste data.

| Date | Task | Critic findings | Fix applied | Human verdict | New rule added? |
|---|---|---|---|---|---|
`;
  return files;
}

function proficiencyFiles(pr) {
  const s = pr.slug;
  return {
    "README.md": `# ${title(s)} proficiency

${pr.medium}: how to work well in this medium and how to check your own output before handing it in.

**Status: stub.** The folders and the training loop exist; the practices do not yet. ${pr.plan ? `Proficiency plan: ${pr.plan}.` : ""} Before it gets content it must pass the evidence gate: a tool-caused failure in at least two backgrounds, and a check that grades it without an LLM.

- **Used by backgrounds:** ${list(pr.usedBy)}.
- **Roles reached:** ${pr.roles.length}.
- **Starting adapters:** ${pr.adapters.join(", ")}.
- **Checks the agent runs on its own output:** ${pr.checks}.

A proficiency never holds discipline judgement: the background says what to make and why; this says how to make it well in the medium and how to check it. In a conflict, the background wins on content and the proficiency wins on mechanics.

## Before you hand in

None yet.
`,
    "practices.md": `# Practices

Craft rules for the medium, each with a reason. None yet.
`,
    "pitfalls.md": `# Pitfalls

Known failure modes in this medium. Each entry: symptom, cause, fix, date, source finding.

| Symptom | Cause | Fix | Date | Source |
|---|---|---|---|---|
`,
    "adapters/README.md": `# Adapters

One file per tool: syntax notes, the version it was tested on, and known quirks. Candidates: ${pr.adapters.join(", ")}. None written yet.
`,
    "checks/README.md": `# Checks

Scripts the agent runs on its own output (render, recalculate, lint). Each must also be usable by the grader. Planned: ${pr.checks}. None written yet.
`,
    "examples/README.md": `# Examples

Small good and bad examples, annotated. None yet.
`,
    "log/README.md": `# Findings log

Findings from graded runs that were routed to this proficiency, and what changed because of them.

| Date | Finding | Seen in background | Fix | Verdict |
|---|---|---|---|---|
`,
  };
}

function competencyStub(unit, kind) {
  const s = unit.slug;
  const where = kind === "background" ? `../backgrounds/${s}/README.md` : `../proficiencies/${s}/README.md`;
  const levels = kind === "background"
    ? "The standard five levels in the [README](README.md#levels)."
    : "The proficiency levels in the [README](README.md#levels-for-proficiencies): produces, verifies, chooses, adapts, teaches.";
  return `# ${title(s)}: competency map

What the [\`${s}\`](${where}) ${kind} must be able to do. Format and levels: see [README](README.md).

**Status: stub.** Drafted from the research anchors when this ${kind} is built (wave ${unit.wave}), then approved by the maintainer. Until then the training loop has nothing to grade against.

## Model company

${kind === "background" ? "The shared model company in the [README](README.md#model-company), unless this map says otherwise." : "Not needed: proficiency assignments are light on discipline. Background assignments whose deliverable is in this medium also feed this map."}

## Goals

None yet.

## Competencies

| # | Competency | Wt | Goals | What good looks like | Maps to |
|---|---|---|---|---|---|

## Levels

${levels}

## Coverage

| Assignment | Archetype | Competencies | Level | Split |
|---|---|---|---|---|

None yet.
`;
}

function assignmentsStub(unit, kind) {
  return `# Assignments: ${unit.slug}

Test assignments for the [\`${unit.slug}\`](../../${kind === "background" ? "backgrounds" : "proficiencies"}/${unit.slug}/README.md) ${kind}. Format and rules: [\`assignments/README.md\`](../README.md). Each assignment is a folder next to this file, tied to [\`competencies/${unit.slug}.md\`](../../competencies/${unit.slug}.md) by its \`meta.yaml\`.

None yet. \`node eval/loop.mjs ${unit.slug}\` reports "nothing to run" until the first assignment exists.
`;
}

// ---------------------------------------------------------------- commands

function scaffold() {
  const cat = loadCatalogue();
  let created = 0;
  const put = (rel, content) => {
    const abs = p(rel);
    if (existsSync(abs)) return;
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, content);
    created++;
  };
  for (const b of cat.backgrounds) {
    const files = backgroundFiles(b, cat);
    // A background that already exists keeps its own layout: only its loop files and module stubs are filled in.
    const exists = existsSync(p("backgrounds", b.slug, "README.md"));
    const loop = new Set(LOOP_FILES.background(b.slug));
    for (const [rel, content] of Object.entries(files)) {
      const full = `backgrounds/${b.slug}/${rel}`;
      if (!exists || loop.has(full) || rel.startsWith("modules/")) put(full, content);
    }
    put(`competencies/${b.slug}.md`, competencyStub(b, "background"));
    put(`assignments/${b.slug}/README.md`, assignmentsStub(b, "background"));
  }
  for (const pr of cat.proficiencies) {
    for (const [rel, content] of Object.entries(proficiencyFiles(pr))) put(`proficiencies/${pr.slug}/${rel}`, content);
    put(`competencies/${pr.slug}.md`, competencyStub(pr, "proficiency"));
    put(`assignments/${pr.slug}/README.md`, assignmentsStub(pr, "proficiency"));
  }
  console.log(`Created ${created} files.`);
}

function check() {
  const cat = loadCatalogue();
  const errors = [];
  const bgs = new Set(cat.backgrounds.map((b) => b.slug));
  const prs = new Set(cat.proficiencies.map((x) => x.slug));
  const all = [...bgs, ...prs, ...cat.roles.map((r) => r.slug)];
  for (const dup of all.filter((s, i) => all.indexOf(s) !== i)) errors.push(`slug used twice: ${dup}`);
  for (const b of cat.backgrounds) {
    if (!b.coreFor.length) errors.push(`background ${b.slug} is core for no role`);
    for (const pr of Object.keys(b.proficiencies ?? {})) if (!prs.has(pr)) errors.push(`background ${b.slug} declares unknown proficiency ${pr}`);
    for (const f of LOOP_FILES.background(b.slug)) if (!existsSync(p(f))) errors.push(`missing ${f}`);
    for (const j of b.jurisdictions ?? []) if (!existsSync(p("backgrounds", b.slug, "standards", "jurisdictions", `${j}.md`))) errors.push(`missing jurisdiction file ${b.slug}/${j}`);
  }
  for (const pr of cat.proficiencies) {
    if (!pr.usedBy.length && !pr.roles.length) errors.push(`proficiency ${pr.slug} is used by nothing`);
    for (const f of LOOP_FILES.proficiency(pr.slug)) if (!existsSync(p(f))) errors.push(`missing ${f}`);
  }
  for (const r of cat.roles) {
    if (!r.name || !r.function || !r.core) errors.push(`role ${r.slug} needs name, function and core`);
    if (!bgs.has(r.core)) errors.push(`role ${r.slug}: unknown core background ${r.core}`);
    const sup = Object.keys(r.supporting ?? {});
    if (sup.length > 2) errors.push(`role ${r.slug}: more than two supporting backgrounds`);
    for (const s of sup) if (!bgs.has(s)) errors.push(`role ${r.slug}: unknown supporting background ${s}`);
    for (const s of sup) if (s === r.core) errors.push(`role ${r.slug}: core repeated as supporting`);
    for (const x of Object.keys(r.proficiencies ?? {})) if (!prs.has(x)) errors.push(`role ${r.slug}: unknown proficiency ${x}`);
    for (const [x, lvl] of Object.entries(r.proficiencies ?? {})) if (!/^L[1-5]$/.test(lvl)) errors.push(`role ${r.slug}: bad level ${lvl} for ${x}`);
  }
  // Folders on disk that the catalogue doesn't know about.
  for (const [dir, known] of [["backgrounds", bgs], ["proficiencies", prs]]) {
    if (!existsSync(p(dir))) continue;
    for (const d of readdirSync(p(dir), { withFileTypes: true })) if (d.isDirectory() && !known.has(d.name)) errors.push(`${dir}/${d.name} is not in catalogue.yaml`);
  }
  if (existsSync(p("assignments"))) {
    for (const d of readdirSync(p("assignments"), { withFileTypes: true })) if (d.isDirectory() && !bgs.has(d.name) && !prs.has(d.name)) errors.push(`assignments/${d.name} belongs to no background or proficiency (roles have no assignments of their own)`);
  }
  console.log(`${cat.backgrounds.length} backgrounds, ${cat.proficiencies.length} proficiencies, ${cat.roles.length} roles.`);
  if (errors.length) {
    console.error(errors.map((e) => `  - ${e}`).join("\n"));
    console.error(`${errors.length} problem(s).`);
    process.exit(1);
  }
  console.log("OK: every role resolves, every background is core for a role, every proficiency is used, every background and proficiency has its training loop files.");
}

function countAssignments(slug) {
  const dir = p("assignments", slug);
  if (!existsSync(dir)) return 0;
  return readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(join(dir, d.name, "assignment.md"))).length;
}

function replaceBetween(file, name, body) {
  const abs = p(file);
  const start = `<!-- catalogue:${name}:start (generated by eval/catalogue.mjs tables; edit catalogue.yaml or roles/ instead) -->`;
  const end = `<!-- catalogue:${name}:end -->`;
  const src = readFileSync(abs, "utf8");
  const re = new RegExp(`<!-- catalogue:${name}:start[^>]*-->[\\s\\S]*?<!-- catalogue:${name}:end -->`);
  if (!re.test(src)) throw new Error(`${file} has no catalogue:${name} markers`);
  writeFileSync(abs, src.replace(re, `${start}\n${body}\n${end}`));
}

function tables() {
  const cat = loadCatalogue();
  const families = [...new Set(cat.backgrounds.map((b) => b.family))];
  const bgTable = families.map((fam) => {
    const rows = cat.backgrounds.filter((b) => b.family === fam).map((b) =>
      `| [\`${b.slug}\`](${b.slug}/README.md) | ${b.summary} | ${b.coreFor.length} | ${b.supports.length} | ${b.gradeability} | ${b.wave === 0 ? "existing" : b.wave} | ${b.status} | ${countAssignments(b.slug)} |`);
    return `### ${fam}\n\n| Background | Judgement it holds | Core for | Supports | Gradeability | Wave | Status | Assignments |\n|---|---|---|---|---|---|---|---|\n${rows.join("\n")}`;
  }).join("\n\n");
  replaceBetween("backgrounds/README.md", "backgrounds", bgTable);

  const prRows = [...cat.proficiencies].map((x) =>
    `| [\`${x.slug}\`](${x.slug}/README.md) | ${x.medium} | ${x.usedBy.length} | ${x.roles.length} | ${x.wave} | ${x.plan} | ${x.status} | ${countAssignments(x.slug)} |`);
  replaceBetween("proficiencies/README.md", "proficiencies",
    `| Proficiency | Medium | Backgrounds | Roles | Wave | Plan | Status | Assignments |\n|---|---|---|---|---|---|---|---|\n${prRows.join("\n")}`);

  const fns = [...new Set(cat.roles.map((r) => r.function))];
  const order = ["Leadership and general management", "Product", "Engineering", "Data", "Security and IT", "Growth and marketing", "Partnerships, sales and monetization", "Customer experience and trust", "Finance and accounting", "Legal and compliance", "People", "Operations and vendors"];
  fns.sort((a, b) => order.indexOf(a) - order.indexOf(b));
  const roleTable = fns.map((fn) => {
    const rows = cat.roles.filter((r) => r.function === fn).map((r) =>
      `| [${r.name}](${r.slug}.yaml) | \`${r.core}\` | ${Object.keys(r.supporting ?? {}).map((s) => `\`${s}\``).join(", ") || "—"} | ${Object.keys(r.proficiencies ?? {}).join(", ")} | ${r.stage} |`);
    return `### ${fn}\n\n| Role | Core | Supporting | Proficiencies | Stage |\n|---|---|---|---|---|\n${rows.join("\n")}`;
  }).join("\n\n");
  replaceBetween("roles/README.md", "roles", roleTable);
  console.log("Tables regenerated.");
}

const cmd = process.argv[2];
if (import.meta.url === `file://${process.argv[1]}`) {
  switch (cmd) {
    case "check": check(); break;
    case "scaffold": scaffold(); break;
    case "tables": tables(); break;
    case "json": console.log(JSON.stringify(loadCatalogue(), null, 2)); break;
    default:
      console.error("Usage: node eval/catalogue.mjs check|scaffold|tables|json");
      process.exit(2);
  }
}
