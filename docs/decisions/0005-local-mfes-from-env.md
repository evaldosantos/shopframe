# 0005. Choose local MFEs in .env and load the rest from staging

Status: Accepted
Date: 2026-12-24

## Context

Running every MFE locally is slow, and a developer usually works on one or two.

## Decision

`LOCAL_MFES` in `.env.local` lists the MFEs that run locally with HMR. `scripts/dev.mjs` starts them, and the shell's `vite.config` points every other remote to `REMOTE_BASE_URL`, using the port and major from `mfes.json`.

## Alternatives

- Always run every app: the local loop slows down as MFEs are added.
- docker compose for the whole system: heavier, and still rebuilds what you are not changing.

## Consequences

A fast local loop against real remotes. This record is open: a runtime manifest could replace `mfes.json`.
