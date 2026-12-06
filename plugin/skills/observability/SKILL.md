---
name: observability
description: Add logs, metrics, traces, health checks and alerts so a system can be understood in production, including agents. Use when shipping a service, adding a critical path, or debugging production blind spots.
metadata:
  stage: ship
  tier: product
---
# Observability

You cannot fix what you cannot see. Checklist: `${CLAUDE_PLUGIN_ROOT}/references/observability-checklist.md`.

1. **Questions first:** what must you be able to answer at 3 a.m.? ("Is it up? Who is affected? What changed?")
2. **Logs:** structured, one request id through the whole path, levels used properly, no secrets or personal data.
3. **Metrics:** latency, traffic, errors, saturation per service; business metrics for key journeys (sign-ups, payments).
4. **Traces:** propagate one id across services, queues and jobs.
5. **Health:** liveness and readiness endpoints that check real dependencies.
6. **Alerts:** on symptoms users feel, each with an owner and a runbook; delete alerts nobody acts on.
7. **Release visibility:** deploy markers, version in logs.
8. **For agents:** an event catalogue (model call, tool call, decision, error), session replay, failure attribution (model, tool, environment or provider), stuck-run detection, cost and latency per run.
9. **Verify:** trigger a failure on purpose and check the signal appears and the alert fires.
