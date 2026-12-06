#!/usr/bin/env node
// Structural checks for every skill, the hooks and the plugin payload.
import { readFileSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { ROOT, PLUGIN, STAGES, TIERS, COMMANDS, listSkills, walk, report } from './lib.mjs';

export const LIMITS = { descChars: 250, modelInvoked: 35, modelDescTotal: 7500, lines: 400, routerLines: 120, payloadMB: 15 };
const ALLOWED_KEYS = new Set(['name', 'description', 'disable-model-invocation', 'metadata']);

export function validateSkills() {
  const errors = [];
  const skills = listSkills();
  const names = new Set(skills.map((s) => s.name));
  const userInvoked = new Set(skills.filter((s) => s.data?.['disable-model-invocation'] === 'true').map((s) => s.name));
  let modelCount = 0;
  let modelChars = 0;

  for (const s of skills) {
    const at = `skills/${s.name}`;
    if (!s.exists) { errors.push(`${at}: missing SKILL.md`); continue; }
    if (!s.data) { errors.push(`${at}: bad or missing frontmatter ${s.error || ''}`); continue; }
    for (const k of Object.keys(s.data)) if (!ALLOWED_KEYS.has(k)) errors.push(`${at}: unknown frontmatter key "${k}"`);
    if (s.data.name !== s.name) errors.push(`${at}: name "${s.data.name}" must equal the folder name`);
    const d = s.data.description || '';
    if (!d) errors.push(`${at}: missing description`);
    if (d.length > LIMITS.descChars) errors.push(`${at}: description is ${d.length} chars (max ${LIMITS.descChars})`);
    if (!/\bUse\b/.test(d)) errors.push(`${at}: description needs a trigger clause ("Use when ...")`);
    const md = s.data.metadata || {};
    if (!STAGES.includes(md.stage)) errors.push(`${at}: metadata.stage must be one of ${STAGES.join(', ')}`);
    if (!TIERS.includes(md.tier)) errors.push(`${at}: metadata.tier must be one of ${TIERS.join(', ')}`);
    const inv = s.data['disable-model-invocation'];
    if (inv !== undefined && inv !== 'true') errors.push(`${at}: disable-model-invocation must be "true" or absent`);
    if (inv !== 'true') { modelCount++; modelChars += d.length; }

    const lines = s.text.split('\n').length;
    const max = s.name === 'arcstack' ? LIMITS.routerLines : LIMITS.lines;
    if (lines > max) errors.push(`${at}: SKILL.md is ${lines} lines (max ${max})`);

    // Referenced plugin files must exist.
    for (const m of s.text.matchAll(/\$\{CLAUDE_(PLUGIN_ROOT|SKILL_DIR)\}\/([^\s`'")\]]+)/g)) {
      const rel = m[2].replace(/[.,;:]+$/, '');
      if (/[<*>]/.test(rel)) continue;
      const base = m[1] === 'PLUGIN_ROOT' ? PLUGIN : s.dir;
      if (!existsSync(path.join(base, rel))) errors.push(`${at}: referenced file does not exist: ${m[0]}`);
    }
    // Slash references must name a real skill or command.
    for (const m of s.text.matchAll(/\/arcstack:([a-z][a-z0-9-]*)/g)) {
      if (!names.has(m[1]) && !COMMANDS.includes(m[1])) errors.push(`${at}: /arcstack:${m[1]} is not a skill or command`);
    }
    // A model-invoked skill never chains into a user-invoked one; it tells the user to run it.
    if (inv !== 'true' && s.name !== 'arcstack') {
      for (const line of s.body.split('\n')) {
        for (const m of line.matchAll(/`([a-z][a-z0-9-]+)`/g)) {
          if (userInvoked.has(m[1])) errors.push(`${at}: names user-invoked skill \`${m[1]}\`; write "/arcstack:${m[1]}" and tell the user to run it`);
        }
      }
    }
  }

  const requiredAgents = ['code-reviewer', 'test-engineer', 'security-auditor', 'performance-auditor', 'accessibility-auditor', 'comment-reviewer', 'worker', 'planner', 'maker', 'checker', 'explorer'];
  for (const a of requiredAgents) if (!existsSync(path.join(PLUGIN, 'agents', `${a}.md`))) errors.push(`agents/${a}.md missing`);
  for (const c of COMMANDS) if (!existsSync(path.join(PLUGIN, 'commands', `${c}.md`))) errors.push(`commands/${c}.md missing`);

  if (modelCount > LIMITS.modelInvoked) errors.push(`${modelCount} model-invoked skills (max ${LIMITS.modelInvoked})`);
  if (modelChars > LIMITS.modelDescTotal) errors.push(`model-invoked descriptions total ${modelChars} chars (max ${LIMITS.modelDescTotal})`);

  // Hook inventory must equal the two documented hooks.
  const hooksFile = path.join(PLUGIN, 'hooks', 'hooks.json');
  try {
    const hooks = JSON.parse(readFileSync(hooksFile, 'utf8')).hooks;
    const events = Object.keys(hooks);
    if (events.join() !== 'PreToolUse') errors.push(`hooks.json must register only PreToolUse (found ${events.join()})`);
    const cmds = JSON.stringify(hooks);
    for (const f of ['guard.mjs', 'run-limits.mjs']) if (!cmds.includes(f)) errors.push(`hooks.json does not register ${f}`);
    if (/session-?start/i.test(cmds)) errors.push('hooks.json must not register a SessionStart hook');
  } catch (e) {
    errors.push(`hooks/hooks.json: ${e.message}`);
  }

  const bytes = walk(PLUGIN).reduce((n, f) => n + statSync(f).size, 0);
  if (bytes > LIMITS.payloadMB * 1024 * 1024) errors.push(`plugin payload is ${(bytes / 1048576).toFixed(1)} MB (max ${LIMITS.payloadMB})`);

  return { errors, stats: { skills: skills.length, modelCount, modelChars } };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(ROOT, 'scripts/validate-skills.mjs')) {
  const { errors, stats } = validateSkills();
  const ok = report(`skills (${stats.skills} skills, ${stats.modelCount} model-invoked, ${stats.modelChars} description chars)`, errors);
  process.exit(ok ? 0 : 1);
}
