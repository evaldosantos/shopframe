# 0011. Share only react, react-dom and react-router as singletons

Status: Accepted
Date: 2026-12-25

## Context

Every dependency shared through Module Federation ties versions across apps.

## Decision

Only `react`, `react-dom` and `react-router` are shared singletons, backed by `resolve.dedupe`. Stores, TanStack Query, Zod and `block-kit` are bundled privately in each app, so each `Root` mounts its own `HostProvider`.

## Alternatives

Share more libraries: smaller bundles, but versions move in lockstep and state can leak between apps.

## Consequences

Upgrading React or the router is a coordinated change, and each MFE carries some duplicated bytes. This record is open: adopting `@module-federation/bridge-react` would change how route modules are mounted.
