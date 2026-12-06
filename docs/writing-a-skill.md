# Writing a skill

The short version is the `write-skill` skill (`/arcstack:write-skill`). The rules the validators enforce:

- `plugin/skills/<name>/SKILL.md`, with the folder name equal to `name`.
- Frontmatter allows only `name`, `description`, `disable-model-invocation` and a `metadata:` map with `stage` and `tier`.
- The description says what the skill does and ends with when to use it ("Use when ..."). At most 250 characters.
- A skill that should fire on its own is model-invoked. Everything else sets `disable-model-invocation: true`. The budget is 35 model-invoked skills and 7,500 description characters in total, because the host lists every description in the context window.
- `SKILL.md` is at most 400 lines; move detail into `references/`.
- A model-invoked skill never names a user-invoked skill as something to run. It says "tell the user to run `/arcstack:<name>`".
- Files you reference with `${CLAUDE_PLUGIN_ROOT}/...` or `${CLAUDE_SKILL_DIR}/...` must exist.
- Gated commands (merge, publish, force-push, `sudo`) may appear only where the text forbids them or asks first.
- Scripts live in the skill's `scripts/` folder, are tested in `tests/`, and never write into the plugin folder.
- Add two routing cases to `evals/routing.json` for every model-invoked skill.

Check with `node scripts/check.mjs`, then regenerate the catalogue with `node scripts/gen-catalogue.mjs`.
