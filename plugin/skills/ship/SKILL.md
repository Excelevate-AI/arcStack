---
name: ship
description: Release safely: pre-launch checklist, production smoke test, staged rollout with monitoring, and a rollback ready as a revert PR. Use when preparing a release or launch.
disable-model-invocation: true
metadata:
  stage: ship
  tier: product
---
# Ship

Shipping is the start of operating. Deploying and publishing are ask-first; this skill prepares and verifies, then hands the button to the owner.

## Before
- [ ] All checks green on the release commit; the definition of done is met (`${CLAUDE_PLUGIN_ROOT}/references/definition-of-done.md`).
- [ ] Migrations are backward compatible and tested on a copy of production-shaped data.
- [ ] Feature flags in place for risky parts; defaults safe.
- [ ] Secrets and config present in the target environment; dev and production are separate (own database, secrets, trusted domains).
- [ ] Monitoring, alerts and a dashboard exist; a runbook names the owner.
- [ ] Rollback plan written: the revert PR, and any data steps.
- [ ] Docs, changelog and release notes written (`docs-and-adrs`).

## Release
1. Prepare the release PR and notes. **Ask the owner** before merging or deploying.
2. Roll out in stages (a small share first, then more), watching error rate, latency and business metrics at each step.
3. **Smoke test production** with the PRD's checklist of key journeys; use a test account, never real customer data.
4. If a signal degrades, stop and roll back by a revert PR; do not push fixes forward under pressure.

## After
- Watch for a defined period; write the outcome and any follow-ups.
- Run `retro` if anything surprised you.

Release gate (Product): the owner approves with the evidence in front of them.
