#!/usr/bin/env node
// Enforces the caps of an active run. Inert unless .arcstack/run.json exists and is active,
// so it never touches ordinary sessions. Caps are iterations, wall-clock time and one
// identical call repeated. Hooks cannot see token usage, so there is no token cap here.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tick } from './run-state.mjs';

function main() {
  let input = {};
  try {
    input = JSON.parse(readFileSync(0, 'utf8') || '{}');
  } catch {
    process.exit(0);
  }
  const dir = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  let result;
  try {
    result = tick(dir, input.tool_name || '', input.tool_input);
  } catch {
    process.exit(0);
  }
  if (!result.ok) {
    process.stderr.write(`arcstack run-limits: stopped because ${result.reason}. Stop work, write the five-line report and list what is unfinished.\n`);
    process.exit(2);
  }
  process.exit(0);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) main();
