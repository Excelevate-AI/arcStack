# 24 Let the types work
**Rule:** make illegal states unrepresentable.
**Apply when:** modelling data in a typed language.
**How:** use unions instead of flags, branded ids instead of bare strings, exhaustive checks instead of defaults, and avoid casts.
**Usual excuse:** "a cast is faster." It moves the bug to runtime.
