# Architecture decision records

One file per decision, numbered in the order it was made. An accepted record is never rewritten: a changed decision gets a new number, and the old record's status becomes `Superseded by NNNN`.

| ADR | Decision | Status |
| --- | --- | --- |
| [0001](0001-module-federation-at-runtime.md) | Compose MFEs at runtime with Module Federation | Accepted |
| [0002](0002-only-the-shell-knows-several-mfes.md) | Only the shell knows about more than one MFE | Accepted |
| [0003](0003-blocks-and-route-modules.md) | Two kinds of MFE surface, blocks and route modules | Accepted |
| [0004](0004-same-structure-in-every-app.md) | Same structure in every app | Accepted |
| [0005](0005-local-mfes-from-env.md) | Choose local MFEs in .env and load the rest from staging | Accepted |
| [0006](0006-contracts-holds-platform-types-only.md) | contracts holds platform types only | Accepted |
| [0007](0007-events-and-commands.md) | Events belong to the emitter, commands to the executor | Accepted |
| [0008](0008-no-platform-events-yet.md) | No platform events until a real use case exists | Accepted |
| [0009](0009-block-api-owned-by-the-mfe.md) | Each block's API is owned by its MFE and inferred by the shell | Accepted |
| [0010](0010-validate-block-config-at-runtime.md) | Validate block config at runtime | Accepted |
| [0011](0011-shared-singletons.md) | Share only react, react-dom and react-router as singletons | Accepted |
