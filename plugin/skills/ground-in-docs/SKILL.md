---
name: ground-in-docs
description: Base implementation on current official documentation for the exact versions in use, and cite it, instead of relying on memory. Use when using a framework, library or API where details may have changed.
metadata:
  stage: define
  tier: feature
---
# Ground in docs

Training memory is stale; docs are the truth for this version.

1. **Detect versions** from lockfiles and manifests.
2. **Fetch the official docs** for those versions (a docs tool, MCP server or web fetch). If none is available, ask the owner for the docs or a link.
3. **Check the specific API** you are about to use: signature, defaults, deprecations, migration notes.
4. **Implement from the docs**, not from memory. Prefer the framework's own primitives to hand-rolled equivalents.
5. **Cite** the doc URL in a short comment or the PR description when the usage is non-obvious.
6. **Flag conflicts** between the docs and the existing code instead of silently choosing.

If docs and behaviour disagree, trust a minimal reproduction over either, and note it.
