---
name: code-review
description: Review a change on five axes (correctness, readability, architecture, security, performance) with severity labels, in layers, ending in a clear verdict. Use when reviewing a diff or PR, or before merging your own work.
metadata:
  stage: review
  tier: feature
---
# Code review

Approve a change when it clearly improves the codebase, even if it is not perfect. Never approve what you have not understood.

## Three layers
1. **Self-review** of your own diff by a fresh-context `code-reviewer` agent.
2. **Automated reviewers on the PR** (bots, CI). Check each comment is valid before fixing it; not every comment is right. Mark invalid ones with a reason.
3. **Human review**, by risk: always for auth, billing, schema and migrations, user data and permissions; skip for copy, styling and small isolated changes.

## Process
1. Read the description and the spec or ticket. Know what it should do.
2. Read the **tests first**: do they prove the behaviour? Any weakened, skipped or deleted test is flagged and needs a reason.
3. Read the diff in logical order. Run it if you can; run the checks.
4. Review on five axes:
   - **Correctness:** edge cases, error paths, concurrency, off-by-one, null handling.
   - **Readability:** names, structure, comments that say why.
   - **Architecture:** fits the design, boundaries respected, no needless abstraction.
   - **Security:** input, authz, secrets, injection (see `security`).
   - **Performance:** N+1, unbounded work, hot paths.
5. **Slop signals:** duplicated helpers, needless wrappers, casts, ignoring framework primitives, API use from stale memory instead of the docs. Ask the author what they think before telling them to change it.
6. **Label every finding:** **Critical** (blocks), **Important** (should fix), **Nit** (optional). Give file, line, problem, fix.
7. **Verdict:** approve, approve with nits, or request changes. Say what you did not verify.

## Size
Small changes review well. A PR over the configured size must say how it was reviewed.

## Red flags
| Excuse | Reality |
|---|---|
| "The tests pass, ship it" | Tests can be weak or edited; read them. |
| "It is the agent's code, it is probably fine" | Agents over-engineer and cut corners; review it harder. |
