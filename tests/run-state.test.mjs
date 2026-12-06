import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { startRun, stopRun, tick, readState } from '../plugin/hooks/run-state.mjs';

const tmp = () => mkdtempSync(path.join(tmpdir(), 'arcstack-run-'));

test('inactive when no run is started', () => {
  const dir = tmp();
  assert.deepEqual(tick(dir, 'Bash', { command: 'ls' }), { ok: true, inactive: true });
});

test('counts iterations and stops at the cap', () => {
  const dir = tmp();
  startRun(dir, { maxIterations: 3, maxRepeat: 99 });
  assert.equal(tick(dir, 'Bash', { command: 'a' }).ok, true);
  assert.equal(tick(dir, 'Bash', { command: 'b' }).ok, true);
  assert.equal(tick(dir, 'Bash', { command: 'c' }).ok, true);
  const r = tick(dir, 'Bash', { command: 'd' });
  assert.equal(r.ok, false);
  assert.match(r.reason, /iteration cap/);
});

test('stops when the same call repeats too often', () => {
  const dir = tmp();
  startRun(dir, { maxRepeat: 2 });
  assert.equal(tick(dir, 'Bash', { command: 'npm test' }).ok, true);
  assert.equal(tick(dir, 'Bash', { command: 'npm test' }).ok, true);
  assert.equal(tick(dir, 'Bash', { command: 'npm test' }).ok, false);
  assert.equal(tick(dir, 'Bash', { command: 'npm run lint' }).ok, true);
});

test('stops at the time cap', () => {
  const dir = tmp();
  const s = startRun(dir, { maxMinutes: 10 });
  const r = tick(dir, 'Read', { file_path: 'x' }, s.started_at + 11 * 60000);
  assert.equal(r.ok, false);
  assert.match(r.reason, /time cap/);
});

test('stop removes the state', () => {
  const dir = tmp();
  startRun(dir);
  assert.ok(readState(dir).active);
  stopRun(dir);
  assert.equal(readState(dir), null);
  assert.equal(existsSync(path.join(dir, '.arcstack', 'run.json')), false);
});
