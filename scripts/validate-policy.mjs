#!/usr/bin/env node
// Re-homed instructions must obey the safety rules: any gated command in a skill, agent,
// command or reference must sit on a line that forbids it, asks first, or cites the matrix.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, PLUGIN, walk, report } from './lib.mjs';

const GATED = [
  /git\s+push\b[^\n]*(--force|\s-f\b)/, /gh\s+pr\s+merge/, /npm\s+publish/, /docker\s+push/, /gh\s+release\s+create/,
  /curl\b[^\n|]*\|\s*(sudo\s+)?(ba)?sh\b/, /(^|\s)sudo\s/, /terraform\s+destroy/, /kubectl\s+delete/, /drop\s+(table|database)/i,
  /npx\s+(--yes|-y)\b/, /git\s+reset\s+--hard/, /git\s+config\s+--global/, /chmod\s+-R/,
];
const MARKER = /\b(never|do not|don't|must not|blocked|block|ask|asks|confirm|approval|approve|prohibited|refuse|not allowed|forbidden|owner|waiting)\b/i;

export function validatePolicy(files = walk(PLUGIN, (f) => f.endsWith('.md'))) {
  const errors = [];
  for (const file of files) {
    if (path.basename(file) === 'permissions.md') continue; // the matrix itself lists every gated command by design
    const rel = path.relative(ROOT, file);
    readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      if (GATED.some((re) => re.test(line)) && !MARKER.test(line)) errors.push(`${rel}:${i + 1}: gated command without a prohibition or ask-first marker: ${line.trim().slice(0, 90)}`);
    });
  }
  return errors;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(ROOT, 'scripts/validate-policy.mjs')) {
  process.exit(report('policy', validatePolicy()) ? 0 : 1);
}
