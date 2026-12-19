import { expect, test, type Page } from '@playwright/test';

import { baseUrlForApp, visualApp } from './app-context';
import { INTERACTIONS, SECTIONS, type SectionName } from './sections';
import { isPlaceholder, preparePage, snapshotName, type ColorScheme } from './prepare-page';
import type { LocaleCode } from './urls';

const LOCALES: LocaleCode[] = ['en-US', 'pt-BR'];
const THEMES: ColorScheme[] = ['light', 'dark'];
const sectionFilter = process.env.VISUAL_SECTION as SectionName | undefined;

function viewportWidth(projectName: string): number {
  const match = /(?:mobile|tablet|desktop)-(\d+)x/.exec(projectName);
  return match ? Number(match[1]) : 1280;
}

function isDesktopProject(projectName: string): boolean {
  return projectName.startsWith('desktop-');
}

function drawerViewport(projectName: string): boolean {
  const width = viewportWidth(projectName);
  return width <= 414 || width === 768;
}

async function openDrawer(page: Page, app: 'legacy' | 'next'): Promise<void> {
  const button = page.locator(INTERACTIONS.menuButton[app]).first();
  await button.click();
  if (app === 'legacy') {
    await expect(page.locator('header.header.active--menu')).toBeVisible();
  } else {
    await expect(page.locator(INTERACTIONS.menuButton[app])).toBeVisible();
  }
}

async function openLanguageMenu(page: Page, app: 'legacy' | 'next'): Promise<void> {
  const root = page.locator(INTERACTIONS.languageRoot[app]).first();
  // Legacy (and the migrated switcher) reveal the menu via :hover CSS.
  await root.scrollIntoViewIfNeeded();
  await root.hover({ force: true });
  await expect(page.locator(INTERACTIONS.languageModal[app]).first()).toBeVisible();
}

for (const locale of LOCALES) {
  for (const theme of THEMES) {
    test.describe(`states ${theme} ${locale}`, () => {
      test('drawer-open', async ({ page }, testInfo) => {
        test.skip(
          !drawerViewport(testInfo.project.name),
          'drawer only on mobile viewports and 768',
        );
        if (sectionFilter && sectionFilter !== 'header') {
          test.skip(true, `filtered to section=${sectionFilter}`);
        }

        const app = visualApp();
        const baseURL = baseUrlForApp(app);
        await preparePage(page, { app, locale, colorScheme: theme, baseURL, keepHeader: true });

        const header = page.locator(SECTIONS.header[app]).first();
        if (app === 'next' && (await isPlaceholder(header))) {
          test.skip(true, 'header is still a placeholder');
        }

        await openDrawer(page, app);
        await expect(header).toHaveScreenshot(
          snapshotName({
            section: 'header',
            project: testInfo.project.name,
            theme,
            locale,
            state: 'drawer-open',
          }),
        );
      });

      test('language-open', async ({ page }, testInfo) => {
        if (sectionFilter && sectionFilter !== 'header') {
          test.skip(true, `filtered to section=${sectionFilter}`);
        }

        const app = visualApp();
        const baseURL = baseUrlForApp(app);
        await preparePage(page, { app, locale, colorScheme: theme, baseURL, keepHeader: true });

        const header = page.locator(SECTIONS.header[app]).first();
        if (app === 'next' && (await isPlaceholder(header))) {
          test.skip(true, 'header is still a placeholder');
        }

        // Language control sits in the header chrome (outside the drawer). Opening the
        // drawer covers it on mobile/768 and blocks hover — keep the drawer closed.
        await openLanguageMenu(page, app);
        await expect(header).toHaveScreenshot(
          snapshotName({
            section: 'header',
            project: testInfo.project.name,
            theme,
            locale,
            state: 'language-open',
          }),
        );
      });

      test('portfolio-card-hover', async ({ page }, testInfo) => {
        if (sectionFilter && sectionFilter !== 'portfolio') {
          test.skip(true, `filtered to section=${sectionFilter}`);
        }

        const app = visualApp();
        const baseURL = baseUrlForApp(app);
        await preparePage(page, { app, locale, colorScheme: theme, baseURL });

        const section = page.locator(SECTIONS.portfolio[app]).first();
        if (app === 'next' && (await isPlaceholder(section))) {
          test.skip(true, 'portfolio is still a placeholder');
        }

        const card = page.locator(INTERACTIONS.portfolioCard[app]).first();
        await card.scrollIntoViewIfNeeded();
        if (isDesktopProject(testInfo.project.name)) {
          await card.hover();
        } else {
          await card.tap().catch(async () => {
            await card.click();
          });
        }

        await expect(card).toHaveScreenshot(
          snapshotName({
            section: 'portfolio',
            project: testInfo.project.name,
            theme,
            locale,
            state: 'card-hover',
          }),
        );
      });

      test('skill-card-hover', async ({ page }, testInfo) => {
        if (sectionFilter && sectionFilter !== 'skills') {
          test.skip(true, `filtered to section=${sectionFilter}`);
        }

        const app = visualApp();
        const baseURL = baseUrlForApp(app);
        await preparePage(page, { app, locale, colorScheme: theme, baseURL });

        const section = page.locator(SECTIONS.skills[app]).first();
        if (app === 'next' && (await isPlaceholder(section))) {
          test.skip(true, 'skills is still a placeholder');
        }

        const card = page.locator(INTERACTIONS.skillCard[app]).first();
        await card.scrollIntoViewIfNeeded();
        if (isDesktopProject(testInfo.project.name)) {
          await card.hover();
        } else {
          await card.tap().catch(async () => {
            await card.click();
          });
        }

        await expect(card).toHaveScreenshot(
          snapshotName({
            section: 'skills',
            project: testInfo.project.name,
            theme,
            locale,
            state: 'card-hover',
          }),
        );
      });

      test('about-social-hover', async ({ page }, testInfo) => {
        if (sectionFilter && sectionFilter !== 'about') {
          test.skip(true, `filtered to section=${sectionFilter}`);
        }

        const app = visualApp();
        const baseURL = baseUrlForApp(app);
        await preparePage(page, { app, locale, colorScheme: theme, baseURL });

        const section = page.locator(SECTIONS.about[app]).first();
        if (app === 'next' && (await isPlaceholder(section))) {
          test.skip(true, 'about is still a placeholder');
        }

        const card = page.locator(INTERACTIONS.aboutSocialCard[app]).first();
        await card.scrollIntoViewIfNeeded();
        if (isDesktopProject(testInfo.project.name)) {
          await card.hover();
        } else {
          await card.tap().catch(async () => {
            await card.click();
          });
        }

        await expect(card).toHaveScreenshot(
          snapshotName({
            section: 'about',
            project: testInfo.project.name,
            theme,
            locale,
            state: 'social-hover',
          }),
        );
      });
    });
  }
}
