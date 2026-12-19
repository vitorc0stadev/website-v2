import { expect, test } from '@playwright/test';

import { baseUrlForApp, visualApp } from './app-context';
import { SECTIONS } from './sections';
import { isPlaceholder, preparePage } from './prepare-page';

/**
 * Proves VISUAL_PARITY=1 is active on the Next app:
 * About en-US still says "21 years old" and the footer ends with "| 2022".
 * Against the legacy app this is always true (literal content).
 */
test.describe('visual parity content', () => {
  test('About en-US contains "21 years old" and footer ends with "| 2022"', async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== 'desktop-1280x900',
      'parity content check runs once on desktop-1280x900',
    );

    const app = visualApp();
    const baseURL = baseUrlForApp(app);

    // Only meaningful as a gate for the Next app under VISUAL_PARITY.
    // Legacy always has these strings; still assert so baseline CI stays honest.
    await preparePage(page, {
      app,
      locale: 'en-US',
      colorScheme: 'light',
      baseURL,
    });

    const about = page.locator(SECTIONS.about[app]).first();
    const footer = page.locator(SECTIONS.footer[app]).first();

    await expect(about).toBeVisible();
    await expect(footer).toBeVisible();

    if (app === 'next' && (await isPlaceholder(about))) {
      test.skip(true, 'about is still a placeholder');
    }
    if (app === 'next' && (await isPlaceholder(footer))) {
      test.skip(true, 'footer is still a placeholder');
    }

    await expect(about).toContainText('21 years old');
    await expect(footer).toContainText('| 2022');
  });
});
