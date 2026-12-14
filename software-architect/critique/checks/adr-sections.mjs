#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Checks that an ADR markdown file contains the required sections.
// Usage: node adr-sections.mjs path/to/adr.md
import { readFileSync } from "node:fs";
const file = process.argv[2];
if (!file) { console.error("Usage: node adr-sections.mjs <adr.md>"); process.exit(1); }
const text = readFileSync(file, "utf8");
// A heading ("## Context", "## 2. Context") or a label line ("Status:", "- **Status:**").
const section = (s) => new RegExp(`^#+\\s*(\\d+[.)]\\s*)?${s}|^[-*\\s]*\\**${s}\\**:`, "im");
const required = {
  Status: section("Status"),
  Context: section("Context"),
  "Options considered": section("Options considered"),
  Decision: section("Decision"),
  // Any heading about failure handling, e.g. "Design and failure handling" or "Failure modes".
  "Design and failure handling": /^#+.*\bfailures?\b/im,
  Consequences: section("Consequences"),
};
const missing = Object.keys(required).filter((name) => !required[name].test(text));
if (missing.length) { console.log("FAIL missing: " + missing.join(", ")); process.exit(2); }
console.log("PASS all required ADR sections present");
