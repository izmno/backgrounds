#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Checks that an ADR markdown file contains the required sections.
// Usage: node adr-sections.mjs path/to/adr.md
import { readFileSync } from "node:fs";
const file = process.argv[2];
if (!file) { console.error("Usage: node adr-sections.mjs <adr.md>"); process.exit(1); }
const text = readFileSync(file, "utf8");
const required = ["Status", "Context", "Options considered", "Decision", "Consequences"];
const missing = required.filter((s) => !new RegExp(`^#+\\s*${s}|^${s}:`, "im").test(text));
if (missing.length) { console.log("FAIL missing: " + missing.join(", ")); process.exit(2); }
console.log("PASS all required ADR sections present");
