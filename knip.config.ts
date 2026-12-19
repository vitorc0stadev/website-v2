import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  entry: [
    'src/app/**/*.{ts,tsx}',
    'src/middleware.ts',
    'src/i18n/**/*.{ts,tsx}',
    'src/features/**/*.{ts,tsx}',
    'src/widgets/**/*.{ts,tsx}',
    'src/shared/**/*.{ts,tsx}',
    'tools/**/*.{ts,mjs}',
    'vitest.config.ts',
    'vitest.setup.ts',
    'tailwind.config.ts',
    'next.config.ts',
  ],
  project: ['src/**/*.{ts,tsx}', 'tools/**/*.{ts,mjs}'],
  ignore: [
    'legacy/**',
    'tools/lint-fixtures/**',
    'tests/visual/**',
    'tests/e2e/**',
    'playwright.config.*',
    'playwright.e2e.config.ts',
  ],
  ignoreDependencies: [
    '@playwright/test',
    '@testing-library/user-event',
    '@commitlint/types',
    'eslint-config-next',
    'eslint-plugin-playwright',
    'eslint-plugin-testing-library',
    '@vitest/eslint-plugin',
    'prettier-plugin-tailwindcss',
    'postcss-load-config',
  ],
  ignoreBinaries: ['playwright'],
  ignoreExportsUsedInFile: true,
};

export default config;
