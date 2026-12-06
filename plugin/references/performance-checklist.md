# Performance checklist

1. State the budget (p95 latency, memory, bundle size, queries per request).
2. Measure a baseline with the project's own tooling; record the environment.
3. Find where the time goes (profile, trace, query plan) before changing anything.
4. Change one thing; re-measure; keep it only if the number moved for the reason you predicted.
5. Usual causes, in order: N+1 queries and missing indexes; work done on every request that could be cached; unbounded payloads and lists; synchronous work that could be queued; large bundles and unoptimised images; layout thrash and needless re-renders.
6. Add a regression guard (a budget in CI) so the gain stays.
7. Do not trade correctness or clarity for a gain you cannot measure.
