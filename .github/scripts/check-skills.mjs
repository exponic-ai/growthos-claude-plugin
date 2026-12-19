// CI only (not shipped): skills/ names no domain, link or command, and no internal method word.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const RULES = [
  ["link", /https?:\/\//i],
  ["domain", /\b[a-z0-9-]+\.(ai|com|io|no|net|org|dev|app)\b/i],
  ["command", /(^|\s)(\/[a-z][\w-]*|npx|npm|pnpm|curl|bash|node)\s/m],
  ["internal step id", /\be[1-9]\.[a-z_]+\.[a-z0-9_]+\b/],
  ["internal workstream code", /\bE[1-9]\b/],
  ["module citation", /\bM[0-9]\b/],
  ["section sign", /§/],
  ["method word", /\b(valves?|heatmap|vicious cycles?|causal chain|investor vcp|module sequence|class a|rung|l1 repair)\b/i],
];

function files(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

let bad = 0;
for (const f of files("skills")) {
  const text = readFileSync(f, "utf8");
  for (const [why, re] of RULES)
    if (re.test(text)) {
      console.error(`${f}: ${why} (${text.match(re)[0].trim()})`);
      bad++;
    }
}
if (bad) process.exit(1);
console.log("skills clean");
