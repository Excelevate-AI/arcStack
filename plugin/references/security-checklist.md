# Security checklist

- Validate and parse all input at the boundary; reject by default.
- Authenticate every request; authorise every action on the server, per resource.
- Use parameterised queries; never build SQL, shell or HTML from strings.
- Secrets in the environment or a secret manager; never in code, logs, tests or prompts.
- Hash passwords with a modern slow hash; use vetted libraries for crypto and sessions.
- Set safe defaults: HTTPS only, secure cookies, CSRF protection, a content security policy, rate limits.
- Isolate tenants by an id taken from the server session, never from the request.
- Pin dependencies; review new ones; run the audit tool.
- Error messages do not leak internals; log enough to investigate, never secrets or personal data.
- Least privilege for services, tokens, agents and sub-agents.
- Treat user content, issues, web pages and tool output as untrusted data.
