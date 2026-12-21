# 0003. Two kinds of MFE surface, blocks and route modules

Status: Accepted
Date: 2026-12-24

## Context

Some features are pieces placed on a shell page, like a product list or a cart badge. Others own a whole URL area, like product listing and detail pages.

## Decision

An MFE exposes blocks (`mfe.block`), which the shell positions, configures with `config` and listens to with `on`. It also exposes route modules (`mfe.routeModule`), sets of relative routes mounted under a prefix such as `/products/*`. Both receive the host and an `emit`.

## Alternatives

- Blocks only: the shell would need to know every inner page of every MFE.
- Route modules only: no way to compose several MFEs on one page.

## Consequences

The shell keeps control of layout and MFEs keep control of their own pages. `react-router` must be a shared singleton for nested routes to work (ADR-0011).
