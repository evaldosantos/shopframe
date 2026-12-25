# 0009. Each block's API is owned by its MFE and inferred by the shell

Status: Accepted
Date: 2026-12-25

## Context

The shell must know what config a block accepts and what events it emits, but the MFE decides both.

## Decision

An MFE declares a block with `mfe.block<Events>()(name, schema, Component)`. The config type comes from the Zod schema and the events from the generic; both travel on a phantom `__api` field. The MFE exports its block types from a types-only `./blocks` entry, and the shell reads them with `ConfigOf` and `EventsOf`, keyed by block id.

## Alternatives

- `config: Record<string, unknown>` with an implicit contract: a page with the wrong config still compiles.
- Prop interfaces written by hand in `contracts`: they drift from the implementation.

## Consequences

Wrong config or handlers for unknown events fail to compile in the shell. The shell depends on each MFE package for types only. Types do not protect against a different deployed version (ADR-0010, ADR-0018).
