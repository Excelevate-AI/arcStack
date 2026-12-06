#!/usr/bin/env node
// plugin.json, marketplace.json and CHANGELOG.md must agree on the version.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, report } from './lib.mjs';

export function validateVersions() {
  const errors = [];
  const read = (p) => readFileSync(path.join(ROOT, p), 'utf8');
  const plugin = JSON.parse(read('plugin/.claude-plugin/plugin.json'));
  const market = JSON.parse(read('.claude-plugin/marketplace.json'));
  const entry = (market.plugins || []).find((p) => p.name === plugin.name);
  if (!entry) errors.push(`marketplace.json has no plugin named ${plugin.name}`);
  else {
    if (entry.version !== plugin.version) errors.push(`marketplace plugin version ${entry.version} != plugin.json ${plugin.version}`);
    if (entry.source !== './plugin') errors.push(`marketplace source must be ./plugin (found ${entry.source})`);
  }
  if (market.metadata?.version !== plugin.version) errors.push(`marketplace metadata.version ${market.metadata?.version} != ${plugin.version}`);
  const top = read('CHANGELOG.md').match(/^## \[([^\]]+)\]/m);
  if (!top || top[1] !== plugin.version) errors.push(`CHANGELOG.md top entry ${top ? top[1] : 'missing'} != ${plugin.version}`);
  return errors;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(ROOT, 'scripts/validate-versions.mjs')) {
  process.exit(report('versions', validateVersions()) ? 0 : 1);
}
