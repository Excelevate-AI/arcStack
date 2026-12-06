#!/usr/bin/env node
// Tier-2 eval: deterministic, token-free routing check. For every model-invoked skill, each
// positive prompt must rank it in the top three by description; each negative prompt must not
// rank it first; no two descriptions may be near-duplicates. Cases live in evals/routing.json.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, listSkills, report, JOBS, SIZES, COMMANDS } from './lib.mjs';

const STOP = new Set('a an the and or of to in on for with is are be it its this that when use using used you your i we my our from as at by not no do does into can should will if then so than also any each every more most less'.split(' '));
const stem = (w) => w.replace(/(ing|ed|es|s)$/, (m, s, off) => (off >= 3 ? '' : m));
export const tokens = (text) => text.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/[\s-]+/).filter((w) => w && !STOP.has(w)).map(stem);

export function rank(prompt, skills) {
  const docs = skills.map((s) => ({ name: s.name, set: new Set(tokens(s.data.description)), nameSet: new Set(tokens(s.name)) }));
  const df = new Map();
  for (const d of docs) for (const t of d.set) df.set(t, (df.get(t) || 0) + 1);
  const q = [...new Set(tokens(prompt))];
  return docs
    .map((d) => ({ name: d.name, score: q.reduce((n, t) => n + ((d.set.has(t) ? 1 : 0) + (d.nameSet.has(t) ? 1.5 : 0)) * Math.log(1 + docs.length / (df.get(t) || 1)), 0) }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

export function runRouting() {
  const errors = [];
  const all = listSkills();
  const model = all.filter((s) => s.data && s.data['disable-model-invocation'] !== 'true');
  const cases = JSON.parse(readFileSync(path.join(ROOT, 'evals/routing.json'), 'utf8'));
  const covered = new Set();
  for (const c of cases) {
    const ranked = rank(c.prompt, model);
    if (c.expect) {
      covered.add(c.expect);
      if (!model.some((s) => s.name === c.expect)) { errors.push(`routing case names a skill that is not model-invoked: ${c.expect}`); continue; }
      const pos = ranked.findIndex((r) => r.name === c.expect) + 1;
      if (pos > 3) errors.push(`"${c.prompt}" should rank ${c.expect} in the top 3 (got ${pos}; top: ${ranked.slice(0, 3).map((r) => r.name).join(', ')})`);
    }
    if (c.not && ranked[0].name === c.not) errors.push(`"${c.prompt}" must not rank ${c.not} first`);
  }
  for (const s of model) if (cases.filter((c) => c.expect === s.name).length < 2) errors.push(`needs at least 2 positive cases: ${s.name}`);
  for (let i = 0; i < model.length; i++) for (let j = i + 1; j < model.length; j++) {
    const a = new Set(tokens(model[i].data.description)), b = new Set(tokens(model[j].data.description));
    const jac = [...a].filter((t) => b.has(t)).length / new Set([...a, ...b]).size;
    if (jac > 0.5) errors.push(`descriptions too similar (${jac.toFixed(2)}): ${model[i].name} / ${model[j].name}`);
  }
  // Router cases (tier 3, run live) must at least be well formed.
  const router = JSON.parse(readFileSync(path.join(ROOT, 'evals/router-cases.json'), 'utf8'));
  const names = new Set(all.map((s) => s.name));
  for (const r of router) {
    if (!JOBS.includes(r.job) && r.job !== 'none') errors.push(`router case has unknown job: ${r.job}`);
    if (!SIZES.includes(r.size) && r.size !== 'none') errors.push(`router case has unknown size: ${r.size}`);
    for (const f of r.first || []) if (!names.has(f) && !COMMANDS.includes(f)) errors.push(`router case names unknown skill: ${f}`);
  }
  return { errors, count: cases.length, router: router.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(ROOT, 'scripts/routing-eval.mjs')) {
  const { errors, count, router } = runRouting();
  process.exit(report(`routing (${count} trigger cases, ${router} router cases for live runs)`, errors) ? 0 : 1);
}
