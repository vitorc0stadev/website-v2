# Agent rules (website-v2)

Imperative project rules for every agent working on this repo.

## Source of truth

- Layout reference is `legacy/nuxt/` (read-only). Rendered output must be pixel-identical.
- Approved copy lives in `messages/{en-US,pt-BR}/`. Do not invent text, links, or dates.
- Dynamic values come from `getDynamicFacts()` (`@/shared/lib/dynamic-facts`).
- Links/email come from `@/shared/config/socials`.
- Visual parity mode: `VISUAL_PARITY=1` (never in Vercel production) loads `tests/visual/legacy-messages/`.

## Structure

- Component folders: `ComponentName/ComponentName.tsx` (+ optional `.module.scss`, `.test.tsx`).
- No `index.ts(x)` barrel files.
- Named exports only (except Next.js route files).
- Imports use `@/` alias. Never `../`.
- Layers: `app` → `widgets` → `features` → `shared`. Features never import features. Outside code only imports a feature's `components/*/*.tsx`.

## Text and i18n

- Visible text only via `next-intl` (`t()`). No JSX string literals.
- Locales: `en-US` (default, `/`) and `pt-BR` (`/pt-BR`). Never use `en`, `pt`, or `br` as locale codes.
- Cookie name: `i18n_redirected`. Navigation wrappers live in `@/i18n/navigation`.

## React

- Server Components by default.
- `"use client"` only where required and only in allowlisted files (SiteHeader, ThemeToggle, LocaleSwitcher, Reveal, Ripple, AnimateIn, ThemeProvider).

## Style

- Tailwind 3.4 tokens are frozen in `tailwind.config.ts`.
- SCSS abstracts in `@/shared/styles/abstracts`.
- No `!important`. No one-off colors outside tokens (except legacy brand gradients).

## Frozen primitives (do not change signatures)

- `AnimateIn({ animation, delay?, duration?, as?, className, children })`
- `Reveal({ delay?, as?, className, children })`
- `Ripple({ as?, className, children, ... })`
- `Button({ href?, variant?, className, children, ... })`
- `SocialLink({ href, title, className?, children })`

## Frozen placeholders (replace body only; keep path + signature + test ids)

| Component      | Signature                         | Root attrs                                   |
| -------------- | --------------------------------- | -------------------------------------------- |
| Hero           | `Hero()`                          | `data-testid="hero"`                         |
| AboutMe        | `AboutMe()`                       | `id="aboutme"` `data-testid="about"`         |
| Skills         | `Skills()`                        | `id="skills"` `data-testid="skills"`         |
| Portfolio      | `Portfolio()`                     | `id="portfolio"` `data-testid="portfolio"`   |
| Experience     | `Experience()`                    | `id="experience"` `data-testid="experience"` |
| SiteHeader     | `SiteHeader()`                    | `data-testid="site-header"`                  |
| SiteFooter     | `SiteFooter()`                    | `data-testid="site-footer"`                  |
| ThemeToggle    | `ThemeToggle({ id, className? })` | —                                            |
| LocaleSwitcher | `LocaleSwitcher({ className? })`  | —                                            |

Feature work removes `data-placeholder` from the root.

## Scope

- Edit only your feature/widget folder and its message namespace.
- Need shared/page/config changes? Comment on the issue instead of editing.

## Commands

- `pnpm check` — lint, fixtures, format, styles, types, knip, unit tests, i18n, content
- `pnpm build`
- `pnpm test:visual -- --section=<section>` (harness from issue #2)
- `pnpm lint:fixtures` — proves ESLint rejects known violations

## Mobile first

- Validate 320 / 360 / 375 / 414 before desktop.
- No horizontal scroll (`scrollWidth <= innerWidth`), especially at 320px.
- Prefer `100vh` then `100dvh` where the legacy used `100vh`.
- Do not block zoom. Respect `prefers-reduced-motion`.

## Git

- Branch `feat/<slug>`, PR into `main`, Conventional Commits title, body `Closes #<n>`.
