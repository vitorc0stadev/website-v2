# website-v2

Portfolio site migration from Nuxt 2 (`legacy/nuxt`, sourced from [vitorc0stadev/my-website](https://github.com/vitorc0stadev/my-website)) to Next.js App Router + TypeScript.

## Stack

- Next.js (App Router) + React + TypeScript (strict)
- Tailwind CSS 3.4
- next-intl (`en-US` at `/`, `pt-BR` at `/pt-BR`)
- next-themes (class-based light/dark)

## Scripts

| Command                     | Purpose                   |
| --------------------------- | ------------------------- |
| `pnpm dev`                  | Local dev server          |
| `pnpm build` / `pnpm start` | Production build          |
| `pnpm check`                | Full quality gate         |
| `pnpm lint:fixtures`        | ESLint negative fixtures  |
| `pnpm test:visual`          | Visual harness (issue #2) |

## Docs

- Agent rules: [`AGENTS.md`](./AGENTS.md)
- Contributing: [`CONTRIBUTING.md`](./CONTRIBUTING.md)
