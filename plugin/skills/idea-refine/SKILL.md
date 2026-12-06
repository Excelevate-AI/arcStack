---
name: idea-refine
description: Turn a rough idea into a sharp one by diverging into variants, then converging on one with clear assumptions. Use when the owner has a vague concept to shape before specifying.
disable-model-invocation: true
metadata:
  stage: discover
  tier: product
---
# Refine an idea

1. **Restate** the idea in one sentence and ask the owner to correct it.
2. **Diverge:** produce 8 to 12 variants by changing one dimension at a time: who it is for, the job it does, the form (tool, service, library, workflow), the scale, the business model, the thing removed. Include one absurdly small version and one ambitious one.
3. **Cluster** the variants and name each cluster.
4. **Converge:** score the clusters on value, feasibility, novelty and fit for the owner. Pick one, and say why the others lost.
5. **State the assumptions** that must hold, each marked provisional, with the cheapest way to check it.
6. **Write the one-pager:** problem, person, solution in two sentences, the first thing to build, what is out of scope, and the riskiest assumption.

Output `docs/arcstack/discover/idea.md`. If the idea is a product, continue with `/arcstack:discover`; if it is a small build, hand off to `spec`.
