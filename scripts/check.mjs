#!/usr/bin/env node
// Runs every check. This is what CI runs, and what to run before committing.
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { ROOT } from './lib.mjs';

const steps = [
  ['validate-skills.mjs'], ['validate-policy.mjs'], ['validate-versions.mjs'], ['routing-eval.mjs'], ['gen-catalogue.mjs', '--check'], ['scan-secrets.mjs'],
];
let failed = 0;
for (const [file, ...args] of steps) {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'scripts', file), ...args], { stdio: 'inherit' });
  if (r.status !== 0) failed++;
}
process.exit(failed ? 1 : 0);
