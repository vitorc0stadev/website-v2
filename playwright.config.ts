import { defineConfig, devices } from '@playwright/test';
import path from 'node:path';

import { parseVisualCli, projectMatchesTier } from './tests/visual/cli';

const { section, tier } = parseVisualCli();

if (section) {
  process.env.VISUAL_SECTION = section;
}
if (tier) {
  process.env.VISUAL_TIER = tier;
}

const isBaselineApp = process.env.VISUAL_APP === 'legacy';
const targetUrl = process.env.TARGET_URL ?? 'http://localhost:3000';
const baselineUrl = process.env.BASELINE_URL ?? 'http://localhost:8000';

const visualProjects = [
  {
    name: 'mobile-320x640',
    use: {
      viewport: { width: 320, height: 640 },
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
    },
  },
  {
    name: 'mobile-360x800',
    use: {
      viewport: { width: 360, height: 800 },
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
    },
  },
  {
    name: 'mobile-375x812',
    use: {
      viewport: { width: 375, height: 812 },
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
    },
  },
  {
    name: 'mobile-414x896',
    use: {
      viewport: { width: 414, height: 896 },
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
    },
  },
  {
    name: 'tablet-640x900',
    use: {
      viewport: { width: 640, height: 900 },
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
    },
  },
  {
    name: 'tablet-768x1024',
    use: {
      viewport: { width: 768, height: 1024 },
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
    },
  },
  {
    name: 'desktop-1024x900',
    use: {
      viewport: { width: 1024, height: 900 },
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
    },
  },
  {
    name: 'desktop-1280x900',
    use: {
      viewport: { width: 1280, height: 900 },
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
    },
  },
  {
    name: 'desktop-1440x900',
    use: {
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
    },
  },
] as const;

const touchProjects = [
  {
    name: 'mobile-touch-iphone13',
    use: {
      ...devices['iPhone 13'],
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    },
  },
  {
    name: 'mobile-touch-pixel7',
    use: {
      ...devices['Pixel 7'],
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    },
  },
] as const;

const filteredVisual = visualProjects.filter((project) => projectMatchesTier(project.name, tier));
const filteredTouch = touchProjects.filter((project) => projectMatchesTier(project.name, tier));

const shouldStartNext =
  !isBaselineApp &&
  !process.env.VISUAL_SKIP_WEBSERVER &&
  (targetUrl.includes('localhost:3000') || targetUrl.includes('127.0.0.1:3000'));

const config = defineConfig({
  testDir: path.join(__dirname, 'tests/visual'),
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  ...(process.env.CI ? { workers: 2 } : {}),
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  timeout: 90_000,
  expect: {
    toHaveScreenshot: {
      threshold: 0.2,
      maxDiffPixelRatio: 0.003,
      animations: 'disabled',
      caret: 'hide',
    },
  },
  snapshotPathTemplate: '{testDir}/baseline/{arg}{ext}',
  use: {
    ...devices['Desktop Chrome'],
    browserName: 'chromium',
    locale: 'en-US',
    timezoneId: 'America/Sao_Paulo',
    colorScheme: 'light',
    deviceScaleFactor: 1,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
    baseURL: isBaselineApp ? baselineUrl : targetUrl,
  },
  projects: [
    ...filteredVisual.map((project) => ({
      name: project.name,
      testIgnore: /touch\.spec\.ts/,
      use: project.use,
    })),
    ...filteredTouch.map((project) => ({
      name: project.name,
      testMatch: /touch\.spec\.ts/,
      use: project.use,
    })),
  ],
  ...(shouldStartNext
    ? {
        webServer: {
          command: 'pnpm build && VISUAL_PARITY=1 pnpm start',
          url: targetUrl,
          reuseExistingServer: !process.env.CI,
          timeout: 300_000,
          env: {
            ...process.env,
            VISUAL_PARITY: '1',
          },
        },
      }
    : {}),
});

export default config;
