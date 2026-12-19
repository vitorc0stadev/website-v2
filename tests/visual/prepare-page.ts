import type { Locator, Page } from '@playwright/test';

import type { AppKind, LocaleCode } from './urls';
import { legacyI18nCookie, nextI18nCookie, urlFor } from './urls';

const DISABLE_MOTION_CSS = `
*, *::before, *::after {
  animation: none !important;
  transition: none !important;
  caret-color: transparent !important;
}
`;

// Fixed legacy header paints over section screenshots after scrollIntoView
// (especially short mobile viewports). Hero/About baselines already exclude it;
// hide it for section captures so Portfolio and later sections stay consistent.
const HIDE_FIXED_HEADER_CSS = `
header.header,
[data-testid="site-header"] {
  visibility: hidden !important;
  pointer-events: none !important;
}
`;

export type ColorScheme = 'light' | 'dark';

export async function preparePage(
  page: Page,
  options: {
    app: AppKind;
    locale: LocaleCode;
    colorScheme: ColorScheme;
    baseURL: string;
    /** Keep the fixed site header visible (header section / interaction tests). */
    keepHeader?: boolean;
  },
): Promise<void> {
  const { app, locale, colorScheme, baseURL, keepHeader = false } = options;

  await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });

  const cookieValue = app === 'legacy' ? legacyI18nCookie(locale) : nextI18nCookie(locale);
  const url = new URL(baseURL);
  await page.context().addCookies([
    {
      name: 'i18n_redirected',
      value: cookieValue,
      domain: url.hostname,
      path: '/',
    },
  ]);

  await page.goto(new URL(urlFor(app, locale), baseURL).toString(), {
    waitUntil: 'domcontentloaded',
  });

  // Trigger ScrollReveal / intersection reveals before freezing motion.
  await page.evaluate(async () => {
    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    const height = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      document.body.offsetHeight,
      document.documentElement.offsetHeight,
    );
    const step = Math.max(200, Math.floor(window.innerHeight * 0.75));
    for (let y = 0; y < height; y += step) {
      window.scrollTo(0, y);
      await delay(50);
    }
    window.scrollTo(0, height);
    await delay(100);
    window.scrollTo(0, 0);
  });

  await page.waitForTimeout(3000);

  await page.addStyleTag({ content: DISABLE_MOTION_CSS });
  if (!keepHeader) {
    await page.addStyleTag({ content: HIDE_FIXED_HEADER_CSS });
  }

  await page.evaluate(async () => {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
  });

  // Settle images in view after motion freeze.
  await page.evaluate(async () => {
    const images = Array.from(document.images);
    await Promise.all(
      images.map((img) => {
        if (img.complete) {
          return Promise.resolve();
        }
        return new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
        });
      }),
    );
  });
}

export async function isPlaceholder(locator: Locator): Promise<boolean> {
  const attr = await locator.getAttribute('data-placeholder');
  return attr === 'true';
}

export function snapshotName(parts: {
  section: string;
  project: string;
  theme: ColorScheme;
  locale: LocaleCode;
  state?: string;
}): string {
  const state = parts.state ?? 'default';
  // Playwright requires an explicit .png/.webp in the name argument.
  // snapshotPathTemplate uses `{arg}{ext}` where `{arg}` is the stem without extension.
  return `${parts.section}--${parts.project}--${parts.theme}--${parts.locale}--${state}.png`;
}
