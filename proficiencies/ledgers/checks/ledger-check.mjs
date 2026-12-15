#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Checks a plain-text ledger in a small subset of Beancount syntax, with no dependencies.
//
//   node ledger-check.mjs books.beancount [--zero 499,580] [--trial-balance]
//
// Checks: every transaction balances per currency (within 0.005); every account is
// opened before it is used; no posting after an account is closed; balance assertions
// hold (Beancount semantics: the balance at the start of the given day); accounts
// passed to --zero end at zero. Prints problems, one per line, and exits 1 if any.
// With --trial-balance, prints the closing balance of every account.
//
// Supported syntax:
//   2026-01-01 open Assets:550-Bank EUR
//   2026-12-31 close Assets:580-Transfers
//   2026-10-03 * "Payee" "Narration"        (or ! for flagged)
//     Assets:550-Bank      -121.00 EUR
//     Expenses:61-Hosting   100.00 EUR
//     Assets:411-VAT-recoverable          ; one posting may omit its amount
//   2026-11-01 balance Assets:550-Bank 1234.56 EUR
// Comments start with ";". Other directives (option, include, price, note...) are ignored.

import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--zero");
if (!file) {
  console.error("Usage: node ledger-check.mjs <file> [--zero acc1,acc2] [--trial-balance]");
  process.exit(2);
}
const zi = args.indexOf("--zero");
const zeroPrefixes = zi === -1 ? [] : (args[zi + 1] ?? "").split(",").filter(Boolean);
const showTb = args.includes("--trial-balance");

const lines = readFileSync(file, "utf8").split("\n");
const problems = [];
const opened = new Map(); // account -> date
const closed = new Map();
const entries = []; // {date, kind, ...}
const ROOTS = /^(Assets|Liabilities|Equity|Income|Expenses)(:[A-Za-z0-9][\w-]*)+$/;
const round = (x) => Math.round(x * 100) / 100;

let current = null;
lines.forEach((raw, i) => {
  const n = i + 1;
  const line = raw.replace(/\s;.*$/, "").replace(/^;.*$/, "");
  if (!line.trim()) { current = null; return; }
  const head = line.match(/^(\d{4}-\d{2}-\d{2})\s+(\S+)\s*(.*)$/);
  if (head) {
    const [, date, kind, rest] = head;
    current = null;
    if (kind === "open" || kind === "close") {
      const acc = rest.split(/\s+/)[0];
      if (!ROOTS.test(acc)) problems.push(`line ${n}: bad account name "${acc}"`);
      entries.push({ date, kind, acc, n });
    } else if (kind === "*" || kind === "!" || kind === "txn") {
      current = { date, kind: "txn", n, title: rest.trim(), postings: [] };
      entries.push(current);
    } else if (kind === "balance") {
      const m = rest.match(/^(\S+)\s+(-?[\d.,]+)\s+([A-Z]{3})/);
      if (!m) problems.push(`line ${n}: cannot read balance assertion`);
      else entries.push({ date, kind: "balance", acc: m[1], amount: Number(m[2].replace(/,/g, "")), cur: m[3], n });
    }
    return;
  }
  if (current && /^\s+\S/.test(line)) {
    const m = line.trim().match(/^(\S+)(?:\s+(-?[\d.,]+)\s+([A-Z]{3}))?/);
    if (!m) { problems.push(`line ${n}: cannot read posting`); return; }
    current.postings.push({ acc: m[1], amount: m[2] === undefined ? null : Number(m[2].replace(/,/g, "")), cur: m[3] ?? null, n });
  }
});

// Stable sort by date; within a day: open, balance (start of day), transactions, close.
const order = { open: 0, balance: 1, txn: 2, close: 3 };
entries.sort((a, b) => a.date.localeCompare(b.date) || order[a.kind] - order[b.kind] || a.n - b.n);

const bal = new Map(); // `${acc}|${cur}` -> amount
const add = (acc, cur, x) => bal.set(`${acc}|${cur}`, round((bal.get(`${acc}|${cur}`) ?? 0) + x));
const balanceOf = (acc, cur) => [...bal.entries()]
  .filter(([k]) => k.split("|")[1] === cur && (k.split("|")[0] === acc || k.split("|")[0].startsWith(acc + ":")))
  .reduce((s, [, v]) => s + v, 0);

for (const e of entries) {
  if (e.kind === "open") {
    if (opened.has(e.acc)) problems.push(`line ${e.n}: ${e.acc} opened twice`);
    opened.set(e.acc, e.date);
  } else if (e.kind === "close") {
    closed.set(e.acc, e.date);
  } else if (e.kind === "balance") {
    const actual = round(balanceOf(e.acc, e.cur));
    if (Math.abs(actual - e.amount) > 0.005) problems.push(`line ${e.n}: balance assertion failed for ${e.acc} on ${e.date}: expected ${e.amount.toFixed(2)} ${e.cur}, ledger has ${actual.toFixed(2)} (difference ${round(actual - e.amount).toFixed(2)})`);
  } else {
    const missing = e.postings.filter((p) => p.amount === null);
    if (e.postings.length < 2) problems.push(`line ${e.n}: transaction ${e.title || "(untitled)"} has fewer than two postings`);
    if (missing.length > 1) problems.push(`line ${e.n}: transaction ${e.title || "(untitled)"} has more than one posting without an amount`);
    const sums = {};
    for (const p of e.postings) if (p.amount !== null) sums[p.cur] = round((sums[p.cur] ?? 0) + p.amount);
    if (missing.length === 1) {
      const curs = Object.keys(sums);
      if (curs.length !== 1) problems.push(`line ${e.n}: cannot infer the missing amount with ${curs.length} currencies`);
      else { missing[0].amount = round(-sums[curs[0]]); missing[0].cur = curs[0]; sums[curs[0]] = 0; }
    }
    for (const [cur, s] of Object.entries(sums)) if (Math.abs(s) > 0.005) problems.push(`line ${e.n}: transaction ${e.title || "(untitled)"} on ${e.date} does not balance: off by ${s.toFixed(2)} ${cur}`);
    for (const p of e.postings) {
      if (!ROOTS.test(p.acc)) problems.push(`line ${p.n}: bad account name "${p.acc}"`);
      const o = opened.get(p.acc);
      if (!o) problems.push(`line ${p.n}: account ${p.acc} is used but never opened`);
      else if (o > e.date) problems.push(`line ${p.n}: account ${p.acc} used on ${e.date} before it was opened on ${o}`);
      const c = closed.get(p.acc);
      if (c && c < e.date) problems.push(`line ${p.n}: account ${p.acc} used on ${e.date} after it was closed on ${c}`);
      if (p.amount !== null && p.cur) add(p.acc, p.cur, p.amount);
    }
  }
}

for (const z of zeroPrefixes) {
  for (const [k, v] of bal) {
    const [acc, cur] = k.split("|");
    if (acc.split(":").some((seg) => seg.startsWith(z)) && Math.abs(v) > 0.005) problems.push(`account ${acc} should be zero at the end but is ${v.toFixed(2)} ${cur}`);
  }
}

if (showTb) {
  for (const [k, v] of [...bal].sort()) if (Math.abs(v) > 0.005) console.log(`${k.replace("|", " ").padEnd(50)} ${v.toFixed(2).padStart(14)}`);
}
const txns = entries.filter((e) => e.kind === "txn").length;
if (problems.length) {
  console.log(problems.join("\n"));
  console.log(`${problems.length} problem(s) in ${txns} transactions.`);
  process.exit(1);
}
console.log(`OK: ${txns} transactions balance, all accounts opened, ${entries.filter((e) => e.kind === "balance").length} balance assertions hold.`);
