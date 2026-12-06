# Observability checklist

- **Logs**: structured, with a request id, level, and no secrets or personal data.
- **Metrics**: the four golden signals (latency, traffic, errors, saturation) for each service; business metrics for key journeys.
- **Traces**: carry one id across services and queues.
- **Health**: a liveness and a readiness check.
- **Alerts**: on symptoms users feel, each with an owner and a runbook link; delete alerts nobody acts on.
- **Dashboards**: one per service answering "is it healthy and what changed?".
- **Release**: deploy markers on graphs; a rollback path tested.
- **For agents**: an event catalogue, session replay, failure attribution (model, tool, environment or provider), stuck-run detection, cost and latency per run.
