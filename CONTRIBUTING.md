# Contributing

1. Work on a branch; never commit to the default branch.
2. Make one change per pull request.
3. Run `node scripts/check.mjs` and `node --test tests/*.test.mjs`. Both must pass.
4. If you add or change a skill, follow [docs/writing-a-skill.md](docs/writing-a-skill.md), add routing cases, and run `node scripts/gen-catalogue.mjs`.
5. If you change a hook, add or update its test in `tests/`.
6. Note user-visible changes in `CHANGELOG.md`, and keep `plugin.json`, `marketplace.json` and the changelog on the same version.
