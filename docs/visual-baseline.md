# Visual baseline harness

Pixel-regression suite that treats the **legacy Nuxt portfolio** as the source of truth and compares the Next.js migration section by section.

## Quick commands

```bash
# Install + Chromium
pnpm install
pnpm exec playwright install chromium

# Generate / refresh committed baselines from the legacy app
BASELINE_URL=https://www.vitorcosta.dev pnpm test:visual:baseline

# Compare the Next app (VISUAL_PARITY=1) against committed baselines
TARGET_URL=http://localhost:3000 pnpm test:visual

# Sanity: re-run against legacy without updating (expects 0 diff)
BASELINE_URL=https://www.vitorcosta.dev pnpm test:visual:sanity

# Filters (also accepted as env VISUAL_SECTION / VISUAL_TIER)
pnpm test:visual -- --section=hero
pnpm test:visual -- --section=hero --tier=mobile
```

### Environment variables

| Variable                | Default                                          | Meaning                                                    |
| ----------------------- | ------------------------------------------------ | ---------------------------------------------------------- |
| `BASELINE_URL`          | `http://localhost:8000`                          | Legacy app origin                                          |
| `TARGET_URL`            | `http://localhost:3000`                          | Next app origin                                            |
| `VISUAL_APP`            | `next` (or `legacy` for baseline/sanity scripts) | Which selectors + URL mapping to use                       |
| `VISUAL_PARITY`         | unset                                            | Next-only: load `tests/visual/legacy-messages/` (issue #1) |
| `VISUAL_SKIP_WEBSERVER` | unset                                            | Skip Playwright `webServer` (CI starts Next itself)        |

### Local legacy server

After issue #1 lands `legacy/nuxt/`:

```bash
pnpm legacy:serve   # npm ci → nuxt generate → serve dist on :8000
```

Nuxt 2 needs Node 16, or Node ≥ 17 with `NODE_OPTIONS=--openssl-legacy-provider` (the script sets this).

**Baseline source used for issue #2:** this worker could not clone the private `vitorc0stadev/website` repo (token scoped to `website-v2` only). Baselines were captured from the live deployment `https://www.vitorcosta.dev` (same Nuxt generate output). Re-run against `pnpm legacy:serve` after #1 merges if you want a fully offline baseline refresh.

## URL mapping

| Locale  | Legacy path | Next path |
| ------- | ----------- | --------- |
| `en-US` | `/en`       | `/`       |
| `pt-BR` | `/`         | `/pt-BR`  |

Snapshot file names always use `en-US` / `pt-BR`. Helper: `tests/visual/urls.ts` → `urlFor(app, locale)`.

## Matrix

- **Sections:** header, hero, about, skills, portfolio, experience, footer
- **Tiers / viewports (deviceScaleFactor 1):**
  - mobile: 320×640, 360×800, 375×812, 414×896
  - tablet: 640×900, 768×1024
  - desktop: 1024×900, 1280×900, 1440×900
- **Themes:** light / dark via `page.emulateMedia({ colorScheme })`
- **Locales:** en-US / pt-BR
- **States (element screenshots):**
  - `drawer-open` — all mobile viewports + 768
  - `language-open` — hover (legacy CSS is `:hover`)
  - `card-hover` — first portfolio card, first skill card
  - `social-hover` — first About social card
- **mobile-touch** (iPhone 13 + Pixel 7, `isMobile` + `hasTouch` + `deviceScaleFactor: 2`): functional tap only, **no** pixel baselines
- **Overflow:** `documentElement.scrollWidth <= window.innerWidth` on every visual viewport × theme × locale
- **Parity probe:** About en-US contains `21 years old`; footer contains `| 2022`

Placeholders: if the Next root node has `data-placeholder="true"`, that case is skipped.

## Determinism

1. Set cookie `i18n_redirected`
2. Navigate with fixed locale + timezone (`America/Sao_Paulo`) + Chromium
3. Scroll the full page to fire reveals
4. Wait ~3s
5. Inject identical freeze CSS on both apps:

```css
*,
*::before,
*::after {
  animation: none !important;
  transition: none !important;
  caret-color: transparent !important;
}
```

6. Await `document.fonts.ready`
7. Screenshot with `toHaveScreenshot` (`threshold: 0.2`, `maxDiffPixelRatio: 0.003`)

Baselines live in `tests/visual/baseline/` via `snapshotPathTemplate`. Naming:

```text
{section}__{project}__{theme}__{locale}__{state}.png
```

## Interpreting diffs

On failure Playwright writes expected / actual / diff under `test-results/`. CI uploads `test-results/` + `playwright-report/`.

- **Layout drift** → fix in the feature PR; do not “improve” the legacy look
- **Content drift** → ensure `VISUAL_PARITY=1` on Next (legacy-messages)
- **Font / antialias noise** → keep thresholds; do not raise silently
- **Flaky motion** → freeze CSS must run **after** the reveal wait

## Known differences (legacy)

### Horizontal overflow

Scanned against `https://www.vitorcosta.dev` across all visual viewports × themes × locales during issue #2:

<!-- KNOWN_OVERFLOW_START -->

**None.** `document.documentElement.scrollWidth <= window.innerWidth` held for every case.
<!-- KNOWN_OVERFLOW_END -->

Feature issues must still produce **no** horizontal overflow on Next.

### Interaction notes

- Language menu is CSS `:hover` based on the legacy site. Visual state `language-open` uses Playwright `hover`. Pure tap does not open the menu on touch devices (product backlog #16). The control lives in the header chrome **outside** the drawer — opening the drawer covers it on mobile/768.
- `mobile-touch` projects assert drawer open + language control tappable only; they do **not** produce pixel baselines (`deviceScaleFactor: 2`).

### Flakiness

Two consecutive full sanity runs against the live legacy URL (`pnpm test:visual:sanity`) produced **0 screenshot diffs** (457 passed / 24 skipped drawer-not-applicable). No flake mitigations beyond the shared freeze CSS + reveal wait were required.
