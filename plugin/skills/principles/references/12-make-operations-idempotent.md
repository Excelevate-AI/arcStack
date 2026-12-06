# 12 Make operations idempotent
**Rule:** running it twice must equal running it once.
**Apply when:** migrations, jobs, webhooks, scripts, retries, resumed agent runs.
**How:** key each effect by a stable id, check before acting, use upserts, and record completion.
**Usual excuse:** "it only runs once." Until a retry, a crash or a resume.
