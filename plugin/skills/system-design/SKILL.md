---
name: system-design
description: Design a production system from requirements to scaling notes: zones, request pipeline, contracts, tenancy, permissions, billing, jobs. Use when architecting a multi-user product or service.
disable-model-invocation: true
metadata:
  stage: design
  tier: product
---
# System design

Work in this order; each step is a short written section in `docs/arcstack/<topic>/system.md`.

1. **Requirements:** functional, non-functional (numbers), the primary user flow, and explicit non-goals.
2. **High-level diagram** of zones: clients, application, identity and billing, real-time, data and background jobs, external services.
3. **Request pipeline** with a typed error at each step: authenticate → resolve tenant → authorise by permission → validate input → check plan entitlement → handle → map to a public shape → validate output.
4. **Contracts first:** versioned APIs and DTOs; the database shape never leaks.
5. **Multi-tenancy:** the tenant id always comes from the server session, never the request; one term for the tenant everywhere; isolation tested.
6. **Permissions, not role names:** check capabilities both when rendering and on every server request.
7. **Billing:** the provider stays the source of truth; webhooks only invalidate local state; metered usage is claimed exactly once (idempotency key).
8. **Background work:** long tasks run as jobs with retries, idempotency and visible status; uploads go straight to storage.
9. **Scaling notes:** stateless servers; one real-time room per conversation; where the first bottleneck will be and how it will be noticed.
10. **Technology last,** by the rule "the team knows it well, you can review it, it is maintained". No days of comparison.

Cross-reference `architect`, `api-design`, `security`, `observability`. Record decisions as ADRs.
