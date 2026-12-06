# Spike

For "does this even work". The goal is an answer, not a product.

1. Ask at most one question, only if the spike cannot start without it.
2. Work in `spikes/<name>/` (git-ignored) or a `spike/<name>` branch. Never on the default branch.
3. Build the thinnest thing that answers the question. No specs, tickets or ceremony. Tests only where they are the fastest way to find out.
4. Prove it works: run it and show the output. A spike that "should work" is not an answer.
5. Finish with one line: **throw away** or **promote**, and what was learned.

Promoting a spike carries its *findings* into `docs/arcstack/<topic>/evidence.md` and rebuilds the code under Feature or Product rules. A spike is never merged as it stands.

A spike that turns out to touch auth, payments, personal data or production systems is raised to at least Feature, with the `security` skill.
