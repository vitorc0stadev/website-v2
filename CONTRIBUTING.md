# Contributing

## Setup

1. Node 22+ (`nvm use` reads `.nvmrc`).
2. `pnpm install`
3. `pnpm dev`

## Quality gate

Run `pnpm check` before opening a PR. CI runs the same command plus `pnpm build`.

## Conventions

See `AGENTS.md` for architecture, i18n, primitives, and scope rules.

## Commits

Conventional Commits enforced by commitlint (`feat:`, `fix:`, `chore:`, …).
