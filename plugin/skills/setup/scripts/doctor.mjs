#!/usr/bin/env node
// Reports what arcstack can rely on in this environment. Read-only; installs nothing.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

const run = (cmd, args) => {
  try {
    return execFileSync(cmd, args, { stdio: ['ignore', 'pipe', 'ignore'], timeout: 4000 }).toString().trim();
  } catch {
    return null;
  }
};
const rows = [];
const add = (name, ok, detail, needed) => rows.push({ name, ok, detail, needed });

add('node', true, process.version, 'hooks, validators');
const git = run('git', ['--version']);
add('git', !!git, git || 'not found', 'everything');
const inRepo = run('git', ['rev-parse', '--is-inside-work-tree']) === 'true';
add('git repository', inRepo, inRepo ? 'yes' : 'not a git repository', 'work branches, PRs');
if (inRepo) {
  const head = run('git', ['symbolic-ref', '--short', '-q', 'refs/remotes/origin/HEAD']);
  add('default branch', !!head, head || 'unknown (no origin/HEAD)', 'guard, PRs');
}
const gh = run('gh', ['--version']);
add('gh', !!gh, gh ? gh.split('\n')[0] : 'not found (PR and issue skills fall back to text)', 'pr, triage, ship');
const py = run('python3', ['--version']);
add('python3', !!py, py || 'not found (optional)', 'some scripts');
const jq = run('jq', ['--version']);
add('jq', !!jq, jq || 'not found (optional)', 'shell helpers');
for (const f of ['AGENTS.md', 'CLAUDE.md', 'docs/arcstack/recipe.json', '.arcstack/config.json']) {
  add(f, existsSync(path.join(process.cwd(), f)), existsSync(path.join(process.cwd(), f)) ? 'present' : 'missing', 'setup');
}
const width = Math.max(...rows.map((r) => r.name.length));
for (const r of rows) console.log(`${r.ok ? 'ok  ' : 'MISS'} ${r.name.padEnd(width)}  ${r.detail}  [${r.needed}]`);
process.exit(0);
