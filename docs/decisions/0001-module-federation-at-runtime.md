# 0001. Compose MFEs at runtime with Module Federation

Status: Accepted
Date: 2026-12-24

## Context

The shell and each MFE must be built, tested and deployed independently. The output is static HTML, CSS and JS.

## Decision

Use Module Federation through `@module-federation/vite`. Each MFE builds a `remoteEntry.js` that exposes its blocks, route modules and `init`. The shell loads them from a URL at runtime.

## Alternatives

- MFEs as npm packages built into the shell: simpler, but every MFE release needs a shell release.
- iframes: strong isolation, but no shared router, awkward sizing and a worse UX.
- single-spa: an extra orchestration layer that a single-framework app does not need.

## Consequences

MFEs deploy without rebuilding the shell. Shared singletons must stay compatible (ADR-0011). Types across the boundary need their own mechanism (ADR-0009). A remote can fail at runtime (ADR-0017).
