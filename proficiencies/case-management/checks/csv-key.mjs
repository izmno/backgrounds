#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Compares a CSV (for example a ticket triage) with an answer key, row by `id`, with no dependencies.
//
//   node csv-key.mjs triage.csv key.csv [--columns category,priority] [--pass 0.75] [--id id]
//
// Rows are matched on the --id column (default "id"). Values are compared trimmed and
// case-insensitive; two numbers match when they differ by less than 0.005. A key cell may list several accepted
// values separated by "|" (e.g. "P2|P1"). Prints per-column accuracy and each mismatch;
// exits 1 when a row is missing or any column scores below --pass.
// The agent can run it on its own output with any key it writes for a self-check.

import { readFileSync } from "node:fs";

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some((x) => x.trim() !== "")) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x.trim() !== "")) rows.push(row);
  const [head, ...body] = rows;
  const cols = head.map((h) => h.trim().toLowerCase());
  return { cols, rows: body.map((r) => Object.fromEntries(cols.map((c, i) => [c, (r[i] ?? "").trim()]))) };
}

const args = process.argv.slice(2);
const [file, keyFile] = args.filter((a, i) => !a.startsWith("--") && !["--columns", "--pass", "--id"].includes(args[i - 1]));
if (!file || !keyFile) { console.error("Usage: node csv-key.mjs <file.csv> <key.csv> [--columns a,b] [--pass 0.75]"); process.exit(2); }
const opt = (name, dflt) => { const i = args.indexOf(name); return i === -1 ? dflt : args[i + 1]; };
const threshold = Number(opt("--pass", "0.75"));
const idCol = opt("--id", "id").toLowerCase();
const same = (a, b) => {
  const x = a.replace(/,/g, ""), y = b.replace(/,/g, "");
  if (x !== "" && y !== "" && !isNaN(Number(x)) && !isNaN(Number(y))) return Math.abs(Number(x) - Number(y)) < 0.005;
  return a.toLowerCase() === b.toLowerCase();
};

const got = parseCsv(readFileSync(file, "utf8"));
const key = parseCsv(readFileSync(keyFile, "utf8"));
const columns = (opt("--columns", "") || key.cols.filter((c) => c !== idCol).join(",")).split(",").map((c) => c.trim().toLowerCase()).filter(Boolean);
const problems = [];
if (!got.cols.includes(idCol)) problems.push(`${file} has no "${idCol}" column`);
for (const c of columns) if (!got.cols.includes(c)) problems.push(`${file} has no "${c}" column`);
const byId = new Map(got.rows.map((r) => [r[idCol]?.toLowerCase(), r]));
const score = Object.fromEntries(columns.map((c) => [c, 0]));
const misses = [];
for (const k of key.rows) {
  const id = k[idCol];
  const r = byId.get(id.toLowerCase());
  if (!r) { problems.push(`row ${id} missing`); continue; }
  for (const c of columns) {
    const accepted = k[c].split("|").map((v) => v.trim());
    if (accepted.some((v) => same(r[c] ?? "", v))) score[c]++;
    else misses.push(`${id} ${c}: got "${r[c] ?? ""}", expected "${k[c]}"`);
  }
}
const n = key.rows.length;
for (const c of columns) {
  const acc = score[c] / n;
  console.log(`${c}: ${score[c]}/${n} (${Math.round(acc * 100)}%)`);
  if (acc < threshold) problems.push(`${c} below ${Math.round(threshold * 100)}%`);
}
if (misses.length) console.log(misses.join("\n"));
if (problems.length) { console.log(problems.join("\n")); process.exit(1); }
console.log("OK");
