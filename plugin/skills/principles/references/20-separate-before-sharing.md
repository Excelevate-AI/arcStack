# 20 Separate before sharing state
**Rule:** split shared state before running things in parallel.
**Apply when:** parallel agents, threads, jobs or worktrees touch the same data.
**How:** give each worker its own copy or branch; a shared file has exactly one writer; merge deliberately.
**Usual excuse:** "they will not collide." They will, at the worst time.
