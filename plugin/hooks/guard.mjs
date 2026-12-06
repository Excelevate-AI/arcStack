#!/usr/bin/env node
// arcstack guard: a PreToolUse hook that blocks or asks before the riskiest actions.
// It is a regex-level backstop, not a sandbox. See docs/safety.md.
//
// Decisions:  allow (exit 0, no output)
//             ask   (exit 0, JSON asking the host to prompt the user)
//             deny  (exit 2, reason on stderr)
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_BRANCHES = ['main', 'master', 'trunk'];

const SECRET_PATH = [
  /(^|\/)\.env(\.(?!example$|sample$|template$|dist$)[^/]+)?$/,
  /\.(pem|p12|pfx)$/,
  /(^|\/)[^/]+\.key$/,
  /(^|\/)id_(rsa|ed25519|ecdsa|dsa)$/,
  /(^|\/)\.ssh\//,
  /(^|\/)\.aws\/(credentials|config)$/,
  /(^|\/)\.(npmrc|netrc|git-credentials|pypirc)$/,
  /(^|\/)\.docker\/config\.json$/,
  /(^|\/)credentials\.json$/,
  /(^|\/)secrets?\.(json|ya?ml|toml)$/,
];

const PROTECTED_PATH = [
  /(^|\/)\.claude\/settings(\.local)?\.json$/,
  /(^|\/)\.arcstack\/(config|run)\.json$/,
  /(^|\/)hooks\/(guard|run-limits|run-state)\.mjs$/,
  /(^|\/)hooks\/hooks\.json$/,
];

const DENY_RULES = [
  [/\bgit\s+(?:-\S+\s+)*push\b[^;&|]*\s(--force\b|--force-with-lease\b|-f\b|--mirror\b|--all\b)/, 'force-pushing, mirroring or pushing every branch'],
  [/\bgit\s+(?:-\S+\s+)*push\b[^;&|]*\s\+\S/, 'force-pushing a "+" refspec'],
  [/\bgit\s+(?:-\S+\s+)*push\b[^;&|]*(\s--delete\b|\s:[\w./-]+)/, 'deleting a remote branch'],
  [/\bgit\s+reset\s+--hard\b/, 'git reset --hard'],
  [/\bgit\s+clean\s+-[a-zA-Z]*f/, 'git clean -f'],
  [/\bgit\s+branch\s+-D\b/, 'git branch -D'],
  [/\bgit\s+(checkout|restore)\s+(--\s+)?\.\s*($|[;&|])/, 'discarding every working-tree change'],
  [/\b(curl|wget)\b[^|;&]*\|\s*(sudo\s+)?(ba|z|da)?sh\b/, 'piping downloaded text into a shell'],
  [/(^|[;&|(\s"'`])sudo\s/, 'sudo'],
  [/\bchmod\s+(-[a-zA-Z]*R|--recursive)\b/, 'chmod -R'],
  [/\bgit\s+config\s+(--global|--system)\b/, 'changing global git config'],
  [/\b(npm|pnpm|yarn)\s+publish\b/, 'publishing a package'],
  [/\bdocker\s+push\b/, 'pushing an image'],
  [/\bgh\s+release\s+create\b/, 'creating a release'],
  [/\b(twine\s+upload|cargo\s+publish|gem\s+push)\b/, 'publishing a package'],
  [/\bterraform\s+destroy\b/, 'terraform destroy'],
  [/\bkubectl\s+delete\b/, 'kubectl delete'],
  [/\bdrop\s+(table|database|schema)\b/i, 'DROP statement'],
  [/\brm\s+-[a-zA-Z]*[rRfF][a-zA-Z]*(?:\s+-\S+)*\s+(?:[^;&|]*\s)?(\/|~|\$HOME|\.\.|\*)(?=\s|$)/, 'recursive delete of a root, home, parent or wildcard path'],
  [/\brm\b[^;&|]*\s\.git(\/|\s|$)/, 'deleting .git'],
  [/\bgh\s+api\b[^;&|]*branches\/[^\s]*\/protection/, 'changing branch protection'],
  [/\bgh\s+(secret|variable)\s+(set|delete|remove)\b/, 'changing CI secrets or variables'],
];

const ASK_RULES = [
  [/\bgh\s+pr\s+merge\b/, 'merging a pull request'],
  [/\bgh\s+api\b[^;&|]*\/merge\b/, 'merging through the API'],
  [/\bgh\s+(pr|issue)\s+(comment|review|close|reopen)\b/, 'commenting on or closing someone else\'s issue or PR'],
  [/\bnpx\s+(?:-\S+\s+)*(--yes|-y)\b/, 'running an unpinned package with npx --yes'],
  [/\bpip3?\s+install\b(?![^;&|]*\s(-r|-e)\s)/, 'installing an unpinned Python package'],
  [/\bnpm\s+(i|install)\s+(-g|--global)\b/, 'a global npm install'],
  [/\b(kubectl\s+(apply|rollout)|terraform\s+apply|vercel\s+(--prod|deploy)|netlify\s+deploy|flyctl?\s+deploy|wrangler\s+(deploy|publish)|serverless\s+deploy|cdk\s+deploy)\b/, 'a deployment'],
  [/\bcurl\b[^;&|]*(hooks\.slack\.com|api\.sendgrid|api\.mailgun|api\.twilio)/, 'sending a message to people'],
];

const READ_VERBS = /\b(cat|less|more|head|tail|bat|xxd|strings|cp|scp|base64|grep|rg|awk|sed|source|od|hexdump)\b|(^|[;&|]\s*)\.\s/;
const WRITE_VERBS = /(>|\btee\b|\bsed\s+-i|\bmv\b|\brm\b|\bcp\b|\bchmod\b|\btruncate\b|\bperl\s+-pi)/;

const norm = (p) => String(p || '').replace(/\\/g, '/');
const anyMatch = (list, p) => list.some((re) => re.test(norm(p)));

export function stripQuotes(cmd) {
  return cmd.replace(/'[^']*'/g, "''").replace(/"(?:\\.|[^"\\])*"/g, '""');
}

// SQL clients take their statement in a quoted argument, so the raw text is checked for DROP.
const SQL_CLIENT = /\b(psql|mysql|mariadb|sqlite3?|sqlcmd|duckdb|clickhouse-client|mongosh|bq\s+query)\b[\s\S]*\bdrop\s+(table|database|schema)\b/i;

function variants(cmd) {
  const out = [stripQuotes(cmd)];
  if (/\b(eval|(ba|z|da)?sh\s+-c|xargs|python3?\s+-c|node\s+-e)\b/.test(cmd) || SQL_CLIENT.test(cmd)) out.push(cmd);
  return out;
}

function git(args, cwd) {
  try {
    return execFileSync('git', args, { cwd, timeout: 1500, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return '';
  }
}

export function loadConfig(cwd) {
  const file = path.join(cwd, '.arcstack', 'config.json');
  try {
    if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8')).guard || {};
  } catch {
    /* a broken config must not disable the guard; defaults apply */
  }
  return {};
}

function pushTarget(cmd, ctx) {
  const m = cmd.match(/\bgit\s+(?:-\S+\s+)*push\b([^;&|]*)/);
  if (!m) return null;
  const args = m[1].trim().split(/\s+/).filter((a) => a && !a.startsWith('-'));
  const refspecs = args.slice(1);
  const defaults = new Set([...DEFAULT_BRANCHES, ...(ctx.defaultBranches || [])]);
  const current = ctx.currentBranch();
  if (refspecs.length === 0) return current && defaults.has(current) ? current : null;
  for (const spec of refspecs) {
    let dst = spec.replace(/^\+/, '');
    if (dst.includes(':')) dst = dst.split(':')[1];
    dst = dst.replace(/^refs\/heads\//, '');
    if (dst === 'HEAD') dst = current;
    if (defaults.has(dst)) return dst;
  }
  return null;
}

export function evaluate(input, ctx = {}) {
  const tool = input.tool_name;
  const ti = input.tool_input || {};
  const cwd = ctx.cwd || input.cwd || process.cwd();
  const cfg = ctx.config || loadConfig(cwd);
  const extraProtected = (cfg.protected_paths || []).map((p) => norm(p));
  const extraSecrets = (cfg.secret_patterns || []).map((s) => new RegExp(s));
  let cachedBranch;
  const full = {
    defaultBranches: cfg.default_branches || [],
    currentBranch: () => {
      if (ctx.currentBranch !== undefined) return ctx.currentBranch;
      if (cachedBranch === undefined) cachedBranch = git(['symbolic-ref', '--short', '-q', 'HEAD'], cwd);
      return cachedBranch;
    },
  };
  const isSecret = (p) => anyMatch(SECRET_PATH, p) || extraSecrets.some((re) => re.test(norm(p)));
  const isProtected = (p) => anyMatch(PROTECTED_PATH, p) || extraProtected.some((x) => norm(p).includes(x));

  if (tool === 'Read' || tool === 'Edit' || tool === 'Write' || tool === 'MultiEdit') {
    const p = ti.file_path || ti.path || '';
    if (isSecret(p)) return { decision: 'deny', reason: `arcstack guard: ${p} looks like a secrets file. Use .env.example or ask the owner to provide the value.` };
    if (tool !== 'Read' && isProtected(p)) return { decision: 'ask', reason: `arcstack guard: ${p} is a protected path (settings, hooks or arcstack config). Approve only if the owner asked for this change.` };
    return { decision: 'allow' };
  }

  if (tool !== 'Bash') return { decision: 'allow' };
  const cmd = String(ti.command || '');
  if (!cmd.trim()) return { decision: 'allow' };

  for (const text of variants(cmd)) {
    for (const [re, why] of DENY_RULES) if (re.test(text)) return { decision: 'deny', reason: `arcstack guard: blocked (${why}). This is on the never-list in references/permissions.md; only the owner can do it.` };
  }

  const target = pushTarget(stripQuotes(cmd), full);
  if (target) return { decision: 'deny', reason: `arcstack guard: blocked (pushing to the default branch "${target}"). Push a work branch and open a PR instead.` };

  const tokens = stripQuotes(cmd).split(/[\s=]+/).map((t) => t.replace(/^['"]|['"]$/g, ''));
  if (READ_VERBS.test(cmd) && tokens.some((t) => t && isSecret(t))) return { decision: 'deny', reason: 'arcstack guard: blocked (reading a secrets file from the shell).' };
  if (WRITE_VERBS.test(stripQuotes(cmd)) && tokens.some((t) => t && isProtected(t))) return { decision: 'ask', reason: 'arcstack guard: this command changes a protected path (settings, hooks or arcstack config). Approve only if the owner asked.' };

  if (/\bgit\s+merge\b/.test(stripQuotes(cmd))) {
    const cur = full.currentBranch();
    if (cur && new Set([...DEFAULT_BRANCHES, ...full.defaultBranches]).has(cur)) return { decision: 'ask', reason: `arcstack guard: merging into the default branch "${cur}".` };
  }

  const rm = stripQuotes(cmd).match(/\brm\s+-[a-zA-Z]*[rR][a-zA-Z]*\s+([^;&|]+)/);
  if (rm) {
    const outside = rm[1].trim().split(/\s+/).filter((a) => (a.startsWith('/') && !a.startsWith(cwd.endsWith('/') ? cwd : cwd + '/')) || a.startsWith('../'));
    if (outside.length) return { decision: 'ask', reason: `arcstack guard: recursive delete outside the working tree (${outside.join(', ')}).` };
  }

  for (const text of variants(cmd)) {
    for (const [re, why] of ASK_RULES) if (re.test(text)) return { decision: 'ask', reason: `arcstack guard: ${why} needs the owner's approval.` };
  }
  return { decision: 'allow' };
}

function main() {
  let input;
  try {
    input = JSON.parse(readFileSync(0, 'utf8') || '{}');
  } catch {
    process.stderr.write('arcstack guard: could not read the hook input, so the action is blocked.\n');
    process.exit(2);
  }
  let result;
  try {
    result = evaluate(input);
  } catch (e) {
    process.stderr.write(`arcstack guard: internal error (${e.message}); the action is blocked.\n`);
    process.exit(2);
  }
  if (result.decision === 'deny') {
    process.stderr.write(result.reason + '\n');
    process.exit(2);
  }
  if (result.decision === 'ask') {
    process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'ask', permissionDecisionReason: result.reason } }));
  }
  process.exit(0);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) main();
