#!/usr/bin/env node
// A small secret scan over tracked-looking files. Use as a pre-commit hook or in CI.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, walk, report } from './lib.mjs';

const PATTERNS = [
  [/AKIA[0-9A-Z]{16}/, 'AWS access key id'],
  [/-----BEGIN (RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/, 'private key'],
  [/gh[pousr]_[A-Za-z0-9]{36,}/, 'GitHub token'],
  [/xox[baprs]-[A-Za-z0-9-]{10,}/, 'Slack token'],
  [/sk-[A-Za-z0-9]{32,}/, 'API secret key'],
  [/(?:api[_-]?key|secret|token|password)\s*[:=]\s*['"][A-Za-z0-9+/_-]{24,}['"]/i, 'hard-coded credential'],
];

export function scan(files) {
  const errors = [];
  for (const f of files) {
    let text;
    try { text = readFileSync(f, 'utf8'); } catch { continue; }
    text.split('\n').forEach((line, i) => {
      for (const [re, what] of PATTERNS) if (re.test(line)) errors.push(`${path.relative(ROOT, f)}:${i + 1}: possible ${what}`);
    });
  }
  return errors;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(ROOT, 'scripts/scan-secrets.mjs')) {
  const files = walk(ROOT, (f) => !/\.(png|jpg|gif|ico|woff2?|zip)$/.test(f) && !f.includes(`${path.sep}tests${path.sep}`));
  process.exit(report('secret scan', scan(files)) ? 0 : 1);
}
