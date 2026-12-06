---
name: ci-cd
description: Set up and maintain CI and deployment pipelines: fast checks on every PR, quality gates, staged deploys, secrets handling, and rollback. Use when creating or changing build, test or release automation.
metadata:
  stage: ship
  tier: product
---
# CI and CD

1. **Pipeline per PR (fast, under 10 minutes):** install with a lockfile, lint, type check, unit tests, build, secret scan, dependency audit. Cache dependencies.
2. **Gates:** required status checks on the default branch; coverage or budget checks only where they catch real regressions.
3. **Slower jobs on merge or schedule:** integration, end to end, security scans, performance budgets.
4. **Deploy in stages:** build once, promote the same artifact: dev, staging, production. Production needs approval (ask-first). Use feature flags for risky changes.
5. **Secrets:** stored in the CI secret store, never printed, scoped to the job, never available to untrusted PRs from forks. You never edit them (never-list).
6. **Pin actions and images** by version or digest.
7. **Rollback:** a tested way to return to the last good release; migrations are backward compatible for one release.
8. **Make failures easy to read:** clear job names, logs that say what to run locally.
9. **Parity:** the CI commands equal the recipe's `check`, so "passes locally" means "passes in CI".

Do not deploy, publish or change protection from this skill without the owner (ask-first and never lists).
