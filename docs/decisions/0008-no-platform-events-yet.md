# 0008. No platform events until a real use case exists

Status: Accepted
Date: 2026-12-24

## Context

It is tempting to define platform-wide events, like `auth:changed`, or mechanisms, like a `StateHub` for shared state or a `RequestBus` for request and response, up front.

## Decision

`contracts` defines none, and `HostApi` defaults to `NoEvents`. A platform event or mechanism is added when an MFE needs it.

## Alternatives

Design the shared state and messaging layer before any MFE needs it.

## Consequences

Less code and no speculative contracts. The first real case will need a `contracts` change and a minor version bump.
