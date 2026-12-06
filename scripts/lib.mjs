// Shared helpers for the validators. Node 18+, no dependencies.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PLUGIN = path.join(ROOT, 'plugin');
export const SKILLS = path.join(PLUGIN, 'skills');

export const STAGES = ['meta', 'discover', 'align', 'define', 'design', 'build', 'verify', 'review', 'ship', 'learn'];
export const TIERS = ['spike', 'feature', 'product', 'any', 'opt'];
export const JOBS = ['Build', 'Fix', 'Restructure', 'Improve', 'Understand', 'Review', 'Ship', 'Decide', 'Resume', 'Document', 'Tune'];
export const SIZES = ['Spike', 'Feature', 'Product'];

// Parses the small frontmatter subset arcstack uses: flat keys plus one `metadata:` map.
export function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { data: null, body: text };
  const data = {};
  let current = null;
  for (const line of m[1].split('\n')) {
    if (!line.trim()) continue;
    const nested = line.match(/^\s{2}([\w-]+):\s*(.*)$/);
    if (nested && current) {
      data[current][nested[1]] = nested[2].trim();
      continue;
    }
    const top = line.match(/^([\w-]+):\s*(.*)$/);
    if (!top) return { data: null, body: text, error: `cannot parse line: ${line}` };
    if (top[2] === '') {
      data[top[1]] = {};
      current = top[1];
    } else {
      data[top[1]] = top[2].trim();
      current = null;
    }
  }
  return { data, body: text.slice(m[0].length) };
}

export function listSkills() {
  return readdirSync(SKILLS)
    .filter((d) => statSync(path.join(SKILLS, d)).isDirectory())
    .sort()
    .map((name) => {
      const file = path.join(SKILLS, name, 'SKILL.md');
      const text = existsSync(file) ? readFileSync(file, 'utf8') : '';
      const { data, body, error } = parseFrontmatter(text);
      return { name, dir: path.join(SKILLS, name), file, text, data, body, error, exists: existsSync(file) };
    });
}

export function walk(dir, filter = () => true) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, filter));
    else if (filter(full)) out.push(full);
  }
  return out;
}

export const COMMANDS = ['spike', 'feature', 'product', 'auto', 'help'];

export function report(title, errors, warnings = []) {
  for (const w of warnings) console.warn(`  warn  ${w}`);
  if (errors.length) {
    console.error(`FAIL ${title}`);
    for (const e of errors) console.error(`  - ${e}`);
  } else {
    console.log(`ok   ${title}`);
  }
  return errors.length === 0;
}
