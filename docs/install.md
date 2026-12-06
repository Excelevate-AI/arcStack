# Install

## Requirements
- Claude Code with plugin support.
- Node.js 18 or later (the hooks and validators). Without it the guard blocks tool calls and says why.
- Git. `gh` is optional and used by the PR and triage skills.
- Python 3 is optional; a few helper scripts and the fixture use it.

## Marketplace

```text
/plugin marketplace add Excelevate-AI/arcStack
/plugin install arcstack@arcstack
```

The repository may be private; the machine then needs Git credentials that can read it.

## From a local clone

```bash
git clone https://github.com/Excelevate-AI/arcStack.git
claude --plugin-dir ./arcStack/plugin
```

## After installing

Run `/arcstack:setup`. It reports what your machine has, asks a few questions with defaults, and proposes `AGENTS.md`, `docs/arcstack/recipe.json` and the context docs as diffs. It is safe to re-run.

## Using the skills with another agent

Every skill is a folder with a `SKILL.md`. Other agents that read that format can use `plugin/skills/<name>/` directly. The router, hooks and commands are Claude Code specific.

## Collisions

Some skill names (`plan`, `debug`, `simplify`, `code-review`) can collide with built-ins or other plugins. The namespaced form (`/arcstack:plan`) always works. `/arcstack:setup` prints any collisions it finds and never disables another plugin for you.

## Uninstall

```text
/plugin uninstall arcstack@arcstack
```

arcStack writes nothing into the plugin folder. Its files in your repo (`docs/arcstack/`, `.arcstack/`) stay until you delete them.
