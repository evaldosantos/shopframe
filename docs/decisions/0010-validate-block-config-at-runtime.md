# 0010. Validate block config at runtime

Status: Accepted
Date: 2026-12-25

## Context

Types check config only at compile time. The deployed MFE can be a different version, and pages may later come from a CMS.

## Decision

`block()` runs the Zod schema's `safeParse` on the config it receives. A failure throws `BlockConfigError`, which the shell's `ErrorBoundary` catches for that block (ADR-0017).

## Alternatives

Trust the types only.

## Consequences

Bad config fails in one slot with a clear message instead of misbehaving silently. Each MFE bundles Zod and pays a small runtime cost.
