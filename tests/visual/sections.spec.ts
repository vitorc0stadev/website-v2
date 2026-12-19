import { expect, test } from '@playwright/test';

import { baseUrlForApp, visualApp } from './app-context';
import { SECTION_NAMES, SECTIONS, type SectionName } from './sections';
import { isPlaceholder, preparePage, snapshotName, type ColorScheme } from './prepare-page';
import type { LocaleCode } from './urls';

const LOCALES: LocaleCode[] = ['en-US', 'pt-BR'];
const THEMES: ColorScheme[] = ['light', 'dark'];

const sectionFilter = process.env.VISUAL_SECTION as SectionName | undefined;
const sections = sectionFilter ? [sectionFilter] : SECTION_NAMES;

for (const section of sections) {
  for (const locale of LOCALES) {
    for (const theme of THEMES) {
      test.describe(`${section} ${theme} ${locale}`, () => {
        test(`default`, async ({ page }, testInfo) => {
          const app = visualApp();
          const baseURL = baseUrlForApp(app);
          await preparePage(page, { app, locale, colorScheme: theme, baseURL });

          const locator = page.locator(SECTIONS[section][app]).first();
          await expect(locator).toBeAttached({ timeout: 15_000 });

          if (app === 'next' && (await isPlaceholder(locator))) {
            test.skip(true, `${section} is still a placeholder on the Next app`);
          }

          await locator.scrollIntoViewIfNeeded();
          await expect(locator).toHaveScreenshot(
            snapshotName({
              section,
              project: testInfo.project.name,
              theme,
              locale,
              state: 'default',
            }),
          );
        });
      });
    }
  }
}
