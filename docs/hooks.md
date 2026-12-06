# Hooks

Two hooks ship, both `PreToolUse`, both Node scripts with no dependencies. Nothing else runs on install, and there is no SessionStart hook: the router skill's description is enough, and a second router would only compete with it.

## guard

Runs on `Bash`, `Read`, `Edit`, `Write` and `MultiEdit`. It makes no network calls and aims for under 50 ms.

| Decision | When |
|---|---|
| **deny** (exit 2, reason on stderr) | Reading or writing secrets files (`.env*` other than examples, keys, `.ssh`, `.aws`, `.npmrc`, `credentials.json`); force-push or delete a remote branch; push to the default branch; `reset --hard`, `clean -f`, `branch -D`; downloaded text piped into a shell; `sudo`; `chmod -R`; global git config; publishing packages or images; `terraform destroy`, `kubectl delete`, `DROP`; deleting `.git` or a root, home or parent path; changing branch protection or CI secrets |
| **ask** (the host prompts you) | `gh pr merge`; merging into the default branch; commenting on or closing issues and PRs; unpinned `npx --yes` and `pip install`; global npm installs; deployments; sending messages; recursive deletes outside the working tree; editing protected paths |
| **allow** | Everything else, including pushing a work branch |

Protected paths always include `.claude/settings*.json`, `.arcstack/config.json`, `.arcstack/run.json` and the hook files, so the agent cannot switch the guard off without asking you. Add your own in `.arcstack/config.json`:

```json
{ "guard": { "protected_paths": ["vendor/ui/"], "secret_patterns": ["\\.vault$"], "default_branches": ["release"] } }
```

Quoted text is ignored, so a commit message that mentions `sudo` does not trip it; commands inside `bash -c`, `eval` and `xargs` are still checked. If Node is missing, or the hook input cannot be read, the guard blocks the action and says why (it fails closed).

## run-limits

Inert unless `.arcstack/run.json` marks an active run. Start one with:

```bash
node plugin/hooks/run-state.mjs start --mode autonomous --max-iterations 200 --max-minutes 120 --max-repeat 3
node plugin/hooks/run-state.mjs status
node plugin/hooks/run-state.mjs stop
```

At a cap it blocks further tool calls with a message telling the agent to stop and write the report. It counts iterations, wall-clock minutes and the same call repeated. It cannot see tokens.

## Disabling

Remove the hook entries from `plugin/hooks/hooks.json` in a local copy, or uninstall the plugin. Turning the router off (`/arcstack off`) does not turn the guard off.
