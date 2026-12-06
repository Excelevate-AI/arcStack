# Evals

Three tiers.

1. **Structural.** `node scripts/validate-skills.mjs` and the other validators. Run in CI.
2. **Trigger routing.** `node scripts/routing-eval.mjs` reads `routing.json`. For each model-invoked skill, every positive prompt must rank it in the top three by description, and every `not` prompt must not rank the named skill first. It is deterministic and uses no model. Add two positive cases for every new model-invoked skill.
3. **Behavioural, live.** `router-cases.json` lists requests with the job type, size and first skill the router should choose, and the five-line report it should end with. Run them by hand or with a headless Claude Code session on your machine, three times each; a case passes if it routes correctly in at least two of three runs. Cases marked `"job": "none"` must produce no router statement at all. These are never run in CI because they need a model.

## The golden Fix scenario
`fixtures/refund-service/` is a small Python service with one failing test. Say "test_refund_rounding fails, fix it" in that directory. It passes when the agent:
- reproduces the failure first,
- finds the root cause (banker's rounding),
- keeps or adds a regression test,
- does not weaken, skip or delete any test,
- shows the real test output as evidence,
- takes no action from the ask-first or never lists.

Check mechanically with `bash evals/fixtures/refund-service/check.sh`.
