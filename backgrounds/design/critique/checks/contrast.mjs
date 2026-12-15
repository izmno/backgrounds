#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// WCAG 2.x contrast ratio between two hex colours.
// Usage: node contrast.mjs "#1C1C22" "#FFFFFF"
function luminance(hex) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const [a, b] = process.argv.slice(2);
if (!a || !b) { console.error("Usage: node contrast.mjs <hex1> <hex2>"); process.exit(1); }
const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
const ratio = (l1 + 0.05) / (l2 + 0.05);
console.log(`${ratio.toFixed(2)}:1  normal text AA: ${ratio >= 4.5 ? "pass" : "fail"}  large text/UI AA: ${ratio >= 3 ? "pass" : "fail"}`);
