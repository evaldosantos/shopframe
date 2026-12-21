# 0004. Same structure in every app

Status: Accepted
Date: 2026-12-24

## Context

The shell and each MFE should read the same way. The same code must run standalone, inside the shell and in tests.

## Decision

Every app has `root/Root.tsx` (providers only), `root/routes.tsx`, an `entry/` folder (`main.tsx` for standalone plus the federated entries), `blocks/` and its own tests. `Root` never creates the router; the shell or the entry does.

## Alternatives

- Each app organized its own way: every move between apps starts with relearning.
- `Root` creating its own router: it breaks when nested inside the shell's router.

## Consequences

Moving between apps is cheap, and tests render through `Root` with `renderWithRoot`.
