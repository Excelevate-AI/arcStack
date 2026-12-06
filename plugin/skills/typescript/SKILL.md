---
name: typescript
description: Write strict, well-typed TypeScript: no any or casts, discriminated unions, exhaustive checks, boundary parsing, and small deep modules. Use when writing or reviewing TypeScript.
metadata:
  stage: build
  tier: any
---
# TypeScript

- **Strict mode on.** `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` where the project allows.
- **No `any`, no `as` casts** to silence errors. Use `unknown` at boundaries and narrow it.
- **Parse at the boundary** (a schema library) and pass typed values inward (principle 02).
- **Model states as discriminated unions**, not several booleans: `{ status: 'loading' } | { status: 'ok'; data: T } | { status: 'error'; error: E }`.
- **Exhaustive switches:** end with `const _never: never = x`.
- **Branded types** for ids and units so a `UserId` cannot be a `OrderId`.
- **Prefer `readonly` and immutability;** return new values.
- **Small deep modules:** export a few functions; keep helpers private.
- **Errors:** a typed result or a documented throw; never swallow.
- **Tests with fixtures typed** so they break when types change; avoid casting test data.
- **Shape of the toolbox:** use the compiler as the first reviewer; fix errors, do not suppress them. A `@ts-expect-error` needs a reason on the same line.
- When migrating a loose codebase, tighten one module at a time and migrate callers before deleting old signatures.
