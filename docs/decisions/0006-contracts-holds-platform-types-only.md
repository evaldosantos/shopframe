# 0006. contracts holds platform types only

Status: Accepted
Date: 2026-12-24

## Context

A shared package listing every MFE's events made each MFE depend on the others' domain, for example cart events in a central `HostEvents`.

## Decision

`@shopframe/contracts` holds only types and no domain: `HostApi`, `EventBus`, `BlockProps`, `BlockComponent`, `RouteModule`, `ConfigOf`, `EventsOf`, `Handlers`, `MfeInit` and `NoEvents`. It has no runtime code.

## Alternatives

A central package with every event and config: one place to look, but every change touches every team.

## Consequences

`contracts` rarely changes. Each MFE's API lives with that MFE (ADR-0009).
