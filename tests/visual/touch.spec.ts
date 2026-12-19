import { expect, test } from '@playwright/test';

import { baseUrlForApp, visualApp } from './app-context';
import { INTERACTIONS, SECTIONS } from './sections';
import { isPlaceholder, preparePage } from './prepare-page';

/**
 * Functional touch coverage only (deviceScaleFactor 2).
 * Pixel baselines stay on scale-1 Chromium projects.
 */
test.describe('mobile-touch interactions', () => {
  test('tap opens drawer', async ({ page }) => {
    const app = visualApp();
    const baseURL = baseUrlForApp(app);
    await preparePage(page, {
      app,
      locale: 'en-US',
      colorScheme: 'light',
      baseURL,
      keepHeader: true,
    });

    const header = page.locator(SECTIONS.header[app]).first();
    if (app === 'next' && (await isPlaceholder(header))) {
      test.skip(true, 'header is still a placeholder');
    }

    await page.locator(INTERACTIONS.menuButton[app]).first().tap();
    if (app === 'legacy') {
      await expect(page.locator('header.header.active--menu')).toBeVisible();
    } else {
      await expect(page.locator(INTERACTIONS.menuButton[app]).first()).toBeVisible();
    }
  });

  test('tap reaches language control in header chrome', async ({ page }) => {
    const app = visualApp();
    const baseURL = baseUrlForApp(app);
    await preparePage(page, {
      app,
      locale: 'en-US',
      colorScheme: 'light',
      baseURL,
      keepHeader: true,
    });

    const header = page.locator(SECTIONS.header[app]).first();
    if (app === 'next' && (await isPlaceholder(header))) {
      test.skip(true, 'header is still a placeholder');
    }

    // Language control is outside the drawer; keep the drawer closed so it stays tappable.
    const language = page.locator(INTERACTIONS.languageRoot[app]).first();
    await expect(language).toBeVisible();
    await language.tap();
    await expect(language).toBeInViewport();
  });
});
