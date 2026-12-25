# 0007. Events belong to the emitter, commands to the executor; the shell translates

Status: Accepted
Date: 2026-12-24

## Context

If catalog emitted `cart:item-added`, catalog would have to know about cart.

## Decision

Blocks and route modules emit their own events, such as `item-added`. An MFE that accepts requests declares commands, such as `CartCommands` with `cart:add-item`, and handles them in its `init`. The shell maps events to commands.

## Alternatives

A global bus with shared event names: every MFE learns everyone's vocabulary.

## Consequences

Catalog and cart do not know each other, and replacing cart only changes the shell's mapping. The shell's `AppEvents` is the union of the commands it can send.
