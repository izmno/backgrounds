#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Packages a background, a proficiency or a role profile as a Hermes / Agent Skills skill.
//
// Usage: node eval/build-skill.mjs <slug> [outDir] [--with-proficiencies]
//   node eval/build-skill.mjs design                         the background alone (what the eval measures)
//   node eval/build-skill.mjs design --with-proficiencies    plus the proficiencies it declares in catalogue.yaml
//   node eval/build-skill.mjs ledgers                        a proficiency on its own
//   node eval/build-skill.mjs controller                     a role: core background, supporting backgrounds'
//                                                            principles and standards, and its proficiencies
//
// Writes <outDir>/<slug>/ (default eval/.build/skills/<slug>/): a copy of the unit's
// folder(s) plus a generated SKILL.md. SKILL.md holds the judgement layer, which must
// always be in context, and an index of every other file for the agent to open on
// demand. The unit's README stays the single source; never edit the generated SKILL.md.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadCatalogue, resolveUnit } from "./catalogue.mjs";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const withProficiencies = args.includes("--with-proficiencies");
const [name, outArg] = args.filter((a) => !a.startsWith("--"));
if (!name || !/^[a-z0-9-]+$/.test(name)) {
  console.error("Usage: node eval/build-skill.mjs <background|proficiency|role> [outDir] [--with-proficiencies]");
  process.exit(2);
}
const unit = resolveUnit(name);
if (!unit) {
  console.error(`Unknown unit ${name}: no backgrounds/${name}/, proficiencies/${name}/ or roles/${name}.yaml`);
  process.exit(2);
}
const outRoot = resolve(outArg ?? join(repoRoot, "eval", ".build", "skills"));
const out = join(outRoot, name);

// Files inlined in SKILL.md: the judgement layer of each kind of unit.
const INLINED = {
  background: ["README.md", "principles/principles.md", "principles/anti-patterns.md"],
  proficiency: ["README.md", "practices.md", "pitfalls.md"],
};

const stripH1 = (md) => md.replace(/^# .*\n+/, "");
const demote = (md, n = 1) => md.replace(/^(#{1,5}) /gm, (_, h) => "#".repeat(Math.min(6, h.length + n)) + " ");

function firstParagraph(md) {
  const body = stripH1(md).trim();
  return body.split(/\n\s*\n/)[0].replace(/\s+/g, " ").trim();
}

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const p = join(dir, entry);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

// One line describing a file: its first heading or first non-empty line.
function summary(path) {
  if (!/\.(md|json|mjs|js|yaml|csv|beancount)$/.test(path)) return "";
  const lines = readFileSync(path, "utf8").split("\n").map((l) => l.trim()).filter(Boolean);
  const heading = lines.find((l) => l.startsWith("# "));
  const line = heading ? heading.slice(2) : (lines.find((l) => !l.startsWith("#!") && !l.includes("SPDX")) ?? "");
  return line.replace(/^\/\/\s*/, "").slice(0, 120);
}

const titleOf = (md, dflt) => (md.match(/^# (.*)$/m) ?? [, dflt])[1];
const read = (dir, rel) => readFileSync(join(dir, rel), "utf8");

/** The inlined judgement layer of one unit, as markdown under the given heading depth. */
function judgement(kind, dir, depth) {
  const parts = [];
  if (kind === "background") {
    parts.push(`${"#".repeat(depth)} Principles (always apply)\n\n${demote(stripH1(read(dir, "principles/principles.md")), depth - 1).trim()}`);
    parts.push(`${"#".repeat(depth)} Anti-patterns (never do these)\n\n${demote(stripH1(read(dir, "principles/anti-patterns.md")), depth - 1).trim()}`);
  } else {
    parts.push(`${"#".repeat(depth)} Practices\n\n${demote(stripH1(read(dir, "practices.md")), depth - 1).trim()}`);
    parts.push(`${"#".repeat(depth)} Pitfalls\n\n${demote(stripH1(read(dir, "pitfalls.md")), depth - 1).trim()}`);
  }
  return parts.join("\n\n");
}

/** Index lines for files under `dir`, shown with `prefix` (their path inside the skill). */
function index(dir, prefix, skip = []) {
  return walk(dir)
    .map((p) => relative(dir, p))
    .filter((rel) => !skip.includes(rel))
    .sort()
    .map((rel) => {
      const s = summary(join(dir, rel));
      return `- \`${prefix}${rel}\`${s ? ` — ${s}` : ""}`;
    })
    .join("\n");
}

const cat = loadCatalogue();
const sections = [];
const copies = []; // [srcDir, destRelative, onlySubfolders?]
let title;
let description;

if (unit.kind === "role") {
  const role = cat.roles.find((r) => r.slug === name);
  const coreDir = join(repoRoot, "backgrounds", role.core);
  title = `${role.name} (role)`;
  description = `Works as a ${role.name}: ${firstParagraph(read(coreDir, "README.md"))}`;
  if (description.length > 300) description = description.slice(0, 297).replace(/\s+\S*$/, "") + "...";
  sections.push(`You work as a **${role.name}**. Your core discipline is \`${role.core}\`; the files under \`backgrounds/${role.core}/\` are your education and experience. Supporting disciplines and proficiencies follow. When they disagree, the core background wins on content and a proficiency wins on how to work in its medium.`);
  sections.push(`## Core background: ${titleOf(read(coreDir, "README.md"), role.core)}\n\n${demote(stripH1(read(coreDir, "README.md")), 1).trim()}\n\n${judgement("background", coreDir, 3)}`);
  copies.push([coreDir, `backgrounds/${role.core}`]);
  for (const [bg, folders] of Object.entries(role.supporting ?? {})) {
    const dir = join(repoRoot, "backgrounds", bg);
    sections.push(`## Supporting background: ${titleOf(read(dir, "README.md"), bg)}\n\nLoaded for its ${folders.join(" and ")} only. ${firstParagraph(read(dir, "README.md"))}\n\n${folders.includes("principles") ? judgement("background", dir, 3) : ""}`);
    for (const f of folders) if (existsSync(join(dir, f))) copies.push([join(dir, f), `backgrounds/${bg}/${f}`]);
  }
  for (const [pr, level] of Object.entries(role.proficiencies ?? {})) {
    const dir = join(repoRoot, "proficiencies", pr);
    sections.push(`## Proficiency: ${titleOf(read(dir, "README.md"), pr)} (target ${level})\n\n${demote(stripH1(read(dir, "README.md")), 1).trim()}\n\n${judgement("proficiency", dir, 3)}`);
    copies.push([dir, `proficiencies/${pr}`]);
  }
} else {
  const readme = read(unit.dir, "README.md");
  title = titleOf(readme, name);
  description = firstParagraph(readme);
  if (description.length > 300) description = description.slice(0, 297).replace(/\s+\S*$/, "") + "...";
  const intro = unit.kind === "background"
    ? "You have this background: the education and experience of a practitioner in this discipline. Apply it to every task in this session. The principles and anti-patterns below always apply."
    : "You have this proficiency: how to work well in this medium and check your own output before handing it in. The practices and pitfalls below always apply.";
  sections.push(`${intro} Open the other files listed at the end when a task touches their topic; paths are relative to this skill's folder.`);
  sections.push(demote(stripH1(readme)).trim());
  sections.push(judgement(unit.kind, unit.dir, 2));
  copies.push([unit.dir, "."]);
  if (unit.kind === "background" && withProficiencies) {
    const declared = cat.backgrounds.find((b) => b.slug === name)?.proficiencies ?? {};
    for (const [pr, level] of Object.entries(declared)) {
      const dir = join(repoRoot, "proficiencies", pr);
      sections.push(`## Proficiency: ${titleOf(read(dir, "README.md"), pr)} (target ${level})\n\nWorking in this medium? Read \`proficiencies/${pr}/README.md\` first. ${firstParagraph(read(dir, "README.md"))}`);
      copies.push([dir, `proficiencies/${pr}`]);
    }
  }
}

// Index of every copied file that isn't already inlined.
const indexLines = copies.map(([src, dest]) => {
  const kind = dest.startsWith("proficiencies/") ? "proficiency" : dest === "." && unit.kind === "proficiency" ? "proficiency" : "background";
  const isWholeUnit = dest === "." || /^(backgrounds|proficiencies)\/[a-z0-9-]+$/.test(dest);
  const skip = isWholeUnit ? INLINED[kind] : [];
  return index(src, dest === "." ? "" : `${dest}/`, skip);
}).filter(Boolean).join("\n");

const skill = `---
name: ${name}
description: ${JSON.stringify(description)}
---

<!-- Generated by eval/build-skill.mjs from ${unit.kind === "role" ? `roles/${name}.yaml` : `${relative(repoRoot, unit.dir)}/`}. Do not edit. -->

# ${title}

${sections.join("\n\n")}

## Files to open on demand

${indexLines}
`;

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const [src, dest] of copies) cpSync(src, join(out, dest), { recursive: true });
writeFileSync(join(out, "SKILL.md"), skill);

const words = skill.split(/\s+/).length;
console.log(`${relative(repoRoot, join(out, "SKILL.md"))}: ${words} words, ${walk(out).length - 1} files`);
