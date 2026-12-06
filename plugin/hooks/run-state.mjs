#!/usr/bin/env node
// Run state for long or unattended runs. Stored per worktree in .arcstack/run.json.
//   node run-state.mjs start --mode autonomous --max-iterations 200 --max-minutes 120 --max-repeat 3
//   node run-state.mjs status
//   node run-state.mjs stop
import { readFileSync, writeFileSync, mkdirSync, existsSync, renameSync, rmSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const stateFile = (dir) => path.join(dir, '.arcstack', 'run.json');

export function readState(dir) {
  try {
    return existsSync(stateFile(dir)) ? JSON.parse(readFileSync(stateFile(dir), 'utf8')) : null;
  } catch {
    return null;
  }
}

export function writeState(dir, state) {
  mkdirSync(path.join(dir, '.arcstack'), { recursive: true });
  const tmp = stateFile(dir) + '.tmp';
  writeFileSync(tmp, JSON.stringify(state, null, 2));
  renameSync(tmp, stateFile(dir));
}

export function startRun(dir, opts = {}) {
  const state = {
    schema_version: 1,
    active: true,
    mode: opts.mode || 'autonomous',
    started_at: Date.now(),
    max_iterations: Number(opts.maxIterations || 200),
    max_minutes: Number(opts.maxMinutes || 120),
    max_repeat: Number(opts.maxRepeat || 3),
    iterations: 0,
    repeats: {},
  };
  writeState(dir, state);
  return state;
}

export function stopRun(dir) {
  rmSync(stateFile(dir), { force: true });
}

// Count one tool call. Returns { ok: true } or { ok: false, reason }.
export function tick(dir, toolName, toolInput, now = Date.now()) {
  const s = readState(dir);
  if (!s || !s.active) return { ok: true, inactive: true };
  s.iterations += 1;
  const minutes = (now - s.started_at) / 60000;
  const key = createHash('sha1').update(toolName + JSON.stringify(toolInput || {})).digest('hex').slice(0, 12);
  s.repeats[key] = (s.repeats[key] || 0) + 1;
  writeState(dir, s);
  if (s.iterations > s.max_iterations) return { ok: false, reason: `iteration cap reached (${s.max_iterations})` };
  if (minutes > s.max_minutes) return { ok: false, reason: `time cap reached (${s.max_minutes} minutes)` };
  if (s.repeats[key] > s.max_repeat) return { ok: false, reason: `the same ${toolName} call was repeated more than ${s.max_repeat} times` };
  return { ok: true };
}

function main(argv) {
  const [cmd, ...rest] = argv;
  const dir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const opt = {};
  for (let i = 0; i < rest.length; i += 2) opt[rest[i].replace(/^--/, '').replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = rest[i + 1];
  if (cmd === 'start') console.log(JSON.stringify(startRun(dir, opt), null, 2));
  else if (cmd === 'stop') { stopRun(dir); console.log('run stopped'); }
  else if (cmd === 'status') console.log(JSON.stringify(readState(dir) || { active: false }, null, 2));
  else { console.error('usage: run-state.mjs start|stop|status [--mode m --max-iterations n --max-minutes n --max-repeat n]'); process.exit(1); }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) main(process.argv.slice(2));
