import { expect, test } from '@playwright/test';

import { baseUrlForApp, visualApp } from './app-context';
import { preparePage, type ColorScheme } from './prepare-page';
import type { LocaleCode } from './urls';

const LOCALES: LocaleCode[] = ['en-US', 'pt-BR'];
const THEMES: ColorScheme[] = ['light', 'dark'];

for (const locale of LOCALES) {
  for (const theme of THEMES) {
    test(`no horizontal overflow ${theme} ${locale}`, async ({ page }, testInfo) => {
      const app = visualApp();
      const baseURL = baseUrlForApp(app);
      await preparePage(page, { app, locale, colorScheme: theme, baseURL });

      const metrics = await page.evaluate(() => {
        const doc = document.documentElement;
        return {
          scrollWidth: doc.scrollWidth,
          innerWidth: window.innerWidth,
          clientWidth: doc.clientWidth,
        };
      });

      const overflowPx = metrics.scrollWidth - metrics.innerWidth;
      const viewport = testInfo.project.name;
      const key = `${app}|${viewport}|${theme}|${locale}`;

      // Known legacy overflows (filled after baseline sanity runs). Next must stay clean.
      const knownLegacyOverflows = new Set<string>([
        // populated after first overflow scan against www.vitorcosta.dev
      ]);

      if (overflowPx > 0) {
        const message =
          `[overflow] ${key} overflow=${overflowPx}px ` +
          `(scrollWidth=${metrics.scrollWidth}, innerWidth=${metrics.innerWidth})`;
        console.warn(message);
        testInfo.annotations.push({ type: 'overflow', description: message });

        if (app === 'legacy' && knownLegacyOverflows.has(key)) {
          return;
        }
      }

      expect(
        metrics.scrollWidth,
        `Horizontal overflow on ${key}: scrollWidth=${metrics.scrollWidth} innerWidth=${metrics.innerWidth}`,
      ).toBeLessThanOrEqual(metrics.innerWidth);
    });
  }
}
