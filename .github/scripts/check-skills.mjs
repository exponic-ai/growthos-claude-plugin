// CI only (not shipped): skills/ names no domain, link, address or command, no internal method word (W5's list,
// generated from the server's code into w5-words.json), and only growthos_* tools the server lists.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const here = new URL(".", import.meta.url);
const w5 = JSON.parse(readFileSync(new URL("w5-words.json", here), "utf8"));
// The connector's tools a skill may name (the server's list; update with the server).
const SERVER_TOOLS = new Set([
  "growthos_list_tasks",
  "growthos_read_task_inputs",
  "growthos_submit_task_answer",
  "growthos_read_package",
  "growthos_read_board_prep",
  "growthos_list_deliverables",
  "growthos_list_approvals",
  "growthos_get_run",
  "growthos_read_campaign_status",
  "growthos_read_cycle_signals",
  "growthos_read_outcomes",
  "growthos_read_grade",
  "growthos_read_funding_route",
  "growthos_list_funding_matches",
  "growthos_read_visibility",
]);

const RULES = [
  ["link", /\b[a-z][a-z0-9+.-]*:\/\//i],
  ["domain", /\b(?:[a-z0-9-]+\.)+[a-z]{2,24}\b(?!\.md\b)/i],
  ["address", /\b(?:\d{1,3}\.){3}\d{1,3}\b|\blocalhost\b/i],
  ["command", /(^|[\s`])(\/[a-z][\w-]*|npx|npm|pnpm|yarn|curl|wget|bash|sh|node|claude|git)\b(?=[\s`])/m],
  ["code block", /```/],
  ["method word", /\b(IEPP|VCP|Growth OS v7)\b/],
];

function files(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

const words = new Set(w5.words.map((w) => w.toLowerCase()));
let bad = 0;
const flag = (f, why, hit) => {
  console.error(`${f}: ${why} (${String(hit).trim().slice(0, 60)})`);
  bad++;
};
for (const f of files("skills")) {
  const raw = readFileSync(f, "utf8");
  // Tool names: only the server's.
  const tools = raw.match(/\bgrowthos_[a-z_]+\b/g) ?? [];
  for (const t of tools) if (!SERVER_TOOLS.has(t)) flag(f, "tool the server does not list", t);
  const body = raw.replace(/\bgrowthos_[a-z_]+\b/g, "tool").replace(/^name: .*$/m, "");
  for (const [why, re] of RULES) {
    const m = body.match(re);
    if (m) flag(f, why, m[0]);
  }
  // snake_case split into words, so "vicious_cycle_heatmap" is read as "vicious cycle heatmap".
  const prose = body.replace(/_/g, " ");
  for (const p of w5.patterns) {
    const m = new RegExp(p.source, p.flags).exec(prose);
    if (m) flag(f, `method word: ${p.why}`, m[0]);
  }
  for (const tok of body.toLowerCase().match(/[a-z0-9_.]+/g) ?? [])
    if (words.has(tok)) flag(f, "internal key or step id", tok);
}
if (bad) process.exit(1);
console.log("skills clean");
