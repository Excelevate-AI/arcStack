import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const script = path.resolve('plugin/skills/discover-evidence/scripts/check-quotes.mjs');

function setup(notes, writeup) {
  const dir = mkdtempSync(path.join(tmpdir(), 'arcstack-q-'));
  mkdirSync(path.join(dir, 'notes'));
  writeFileSync(path.join(dir, 'notes', 'p1.md'), notes);
  writeFileSync(path.join(dir, 'w.md'), writeup);
  return dir;
}

test('passes when every quote is in the notes', () => {
  const dir = setup('P1: "I spend two hours every Friday on this report."\n', 'Theme: "I spend two hours every Friday on this report."');
  const r = spawnSync('node', [script, path.join(dir, 'w.md'), path.join(dir, 'notes')]);
  assert.equal(r.status, 0, r.stderr.toString());
});

test('fails on an invented quote', () => {
  const dir = setup('P1: "It takes a while."\n', 'Theme: "Nobody has ever complained about the process at all."');
  const r = spawnSync('node', [script, path.join(dir, 'w.md'), path.join(dir, 'notes')]);
  assert.equal(r.status, 1);
  assert.match(r.stderr.toString(), /NOT FOUND/);
});
