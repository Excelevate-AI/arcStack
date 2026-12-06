---
name: api-design
description: Design stable, hard-to-misuse interfaces (REST, library, CLI, events) contract-first with errors, versioning and examples. Use when creating or changing any public interface or boundary between modules.
metadata:
  stage: design
  tier: feature
---
# API design

An interface is a promise. Design it for the caller and for change.

1. **Write the usage first:** three real calls, including a failure, as the caller would write them.
2. **Contract first:** write the schema or types (OpenAPI, types, protobuf) before the handler. Versioned DTOs mean the database shape never leaks.
3. **Make misuse hard:** required over optional, specific types over strings, one way to do each thing, safe defaults.
4. **Errors:** typed, stable, with a code, a human message and, where useful, a hint. Map internal errors to public ones; never expose stack traces.
5. **Idempotency and retries:** safe methods are safe; unsafe ones accept an idempotency key.
6. **Pagination, filtering and limits** from day one for any list.
7. **Compatibility:** adding a field is fine; removing, renaming or changing meaning is a breaking change and needs a version or a deprecation window (see `deprecation-and-migration`).
8. **Document** with examples that run; test the contract with a consumer-side test.
9. **Security:** authenticate, authorise per resource, validate input, rate limit.

## Red flags
| Excuse | Reality |
|---|---|
| "Return the DB row directly" | Now your schema is your API. |
| "We will version it later" | Later means a breaking change to every caller. |
