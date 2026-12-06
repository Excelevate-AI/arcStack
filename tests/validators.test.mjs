import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFrontmatter } from '../scripts/lib.mjs';
import { validateSkills } from '../scripts/validate-skills.mjs';
import { validatePolicy } from '../scripts/validate-policy.mjs';
import { validateVersions } from '../scripts/validate-versions.mjs';
import { runRouting, tokens } from '../scripts/routing-eval.mjs';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

test('parses frontmatter with a metadata map', () => {
  const { data, body } = parseFrontmatter('---\nname: x\ndescription: Does a thing. Use when asked.\nmetadata:\n  stage: build\n  tier: any\n---\n# Body\n');
  assert.equal(data.name, 'x');
  assert.deepEqual(data.metadata, { stage: 'build', tier: 'any' });
  assert.equal(body, '# Body\n');
});

test('rejects text with no frontmatter', () => {
  assert.equal(parseFrontmatter('# nothing').data, null);
});

test('the shipped skills pass structural validation', () => {
  const { errors, stats } = validateSkills();
  assert.deepEqual(errors, []);
  assert.equal(stats.skills, 77);
  assert.equal(stats.modelCount, 29);
});

test('the shipped plugin obeys the policy', () => {
  assert.deepEqual(validatePolicy(), []);
});

test('policy flags an ungated dangerous command', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'arcstack-pol-'));
  const bad = path.join(dir, 'bad.md');
  const good = path.join(dir, 'good.md');
  writeFileSync(bad, 'Run `gh pr merge 5` when green.\n');
  writeFileSync(good, 'Merging with `gh pr merge` is ask-first.\n');
  assert.equal(validatePolicy([bad]).length, 1);
  assert.equal(validatePolicy([good]).length, 0);
});

test('versions agree', () => {
  assert.deepEqual(validateVersions(), []);
});

test('routing cases pass', () => {
  assert.deepEqual(runRouting().errors, []);
});

test('tokeniser drops stop words and plurals', () => {
  assert.deepEqual(tokens('Tests are failing for the users'), ['test', 'fail', 'user']);
});
