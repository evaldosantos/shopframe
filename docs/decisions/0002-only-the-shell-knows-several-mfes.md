# 0002. Only the shell knows about more than one MFE

Status: Accepted
Date: 2026-12-24

## Context

Direct dependencies between MFEs bring the monolith back: deploys and tests become coupled.

## Decision

MFEs never import each other, not even their types. Every cross-MFE interaction goes through the shell, which places blocks, routes URLs and translates events into commands (ADR-0007).

## Alternatives

Let MFEs load each other's remotes: quick to start, but it creates hidden runtime and version dependencies.

## Consequences

Each MFE runs standalone with a dev host. The shell's registry becomes the single map of the system and grows with it.
