import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import vitest from '@vitest/eslint-plugin';
import boundaries from 'eslint-plugin-boundaries';
import checkFile from 'eslint-plugin-check-file';
import { importX } from 'eslint-plugin-import-x';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import playwright from 'eslint-plugin-playwright';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import tailwindcss from 'eslint-plugin-tailwindcss';
import testingLibrary from 'eslint-plugin-testing-library';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const useClientRestriction = {
  selector:
    'ExpressionStatement > Literal[value="use client"], ExpressionStatement > Literal[value="use server"]',
  message:
    '"use client" / "use server" is restricted. Add an override for this file if it is explicitly allowed.',
};

const clientAllowedGlobs = [
  'src/widgets/site-header/components/SiteHeader/SiteHeader.tsx',
  'src/features/theme-toggle/components/ThemeToggle/ThemeToggle.tsx',
  'src/features/locale-switcher/components/LocaleSwitcher/LocaleSwitcher.tsx',
  'src/shared/ui/Reveal/Reveal.tsx',
  'src/shared/ui/Ripple/Ripple.tsx',
  'src/shared/ui/AnimateIn/AnimateIn.tsx',
  'src/shared/ui/ThemeProvider/ThemeProvider.tsx',
];

/** @type {import('eslint').Linter.Config[]} */
const config = [
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'coverage/**',
      'legacy/**',
      'tools/lint-fixtures/**',
      'next-env.d.ts',
      'pnpm-lock.yaml',
      'public/**',
      'src/assets/**',
      'playwright.config.*',
      'playwright.e2e.config.ts',
      'tests/visual/**',
    ],
  },
  js.configs.recommended,
  ...compat.extends('next/core-web-vitals'),
  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      'no-console': 'off',
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [...tseslint.configs.strictTypeChecked, ...tseslint.configs.stylisticTypeChecked],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: __dirname,
      },
    },
    settings: {
      react: { version: 'detect' },
      'import-x/resolver': {
        typescript: {
          project: './tsconfig.json',
        },
      },
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app/*' },
        { type: 'middleware', pattern: 'src/middleware.ts', mode: 'full' },
        { type: 'i18n', pattern: 'src/i18n/*' },
        { type: 'widget', pattern: 'src/widgets/*' },
        { type: 'feature', pattern: 'src/features/*', capture: ['feature'] },
        { type: 'shared', pattern: 'src/shared/*' },
        {
          type: 'feature-public',
          pattern: 'src/features/*/components/*/*.tsx',
          mode: 'full',
          capture: ['feature', 'component'],
        },
      ],
      'boundaries/include': ['src/**/*.*'],
      tailwindcss: {
        callees: ['cn'],
        config: 'tailwind.config.ts',
        whitelist: [
          'home',
          'btn',
          'btnBlue',
          'btn-blue',
          'dark',
          // Legacy About section hooks (visual selectors + BEM leftovers).
          'about',
          'about__infos',
          'about-__social',
          'about-card',
          'hero',
        ],
      },
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      boundaries,
      'check-file': checkFile,
      'import-x': importX,
      'jsx-a11y': jsxA11y,
      react,
      'react-hooks': reactHooks,
      tailwindcss,
    },
    rules: {
      ...react.configs.flat.recommended.rules,
      ...react.configs.flat['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.strict.rules,
      ...tailwindcss.configs.recommended.rules,

      'react-hooks/exhaustive-deps': 'error',
      'react/function-component-definition': [
        'error',
        {
          namedComponents: 'function-declaration',
          unnamedComponents: 'function-expression',
        },
      ],
      'react/no-array-index-key': 'error',
      'react/jsx-no-leaked-render': 'error',
      'react/no-unstable-nested-components': 'error',
      'react/self-closing-comp': 'error',
      'react/jsx-no-useless-fragment': 'error',
      'react/jsx-no-literals': 'error',
      'react/prop-types': 'off',
      '@next/next/no-img-element': 'error',

      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',

      eqeqeq: ['error', 'always'],
      curly: ['error', 'all'],
      'prefer-const': 'error',
      'no-console': ['error', { allow: ['warn', 'error'] }],
      'no-restricted-syntax': ['error', useClientRestriction],

      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['../*', '../**'],
              message: 'Use the @/ alias instead of relative parent imports.',
            },
            {
              group: ['next/link', 'next/navigation', 'next/router'],
              message: 'Use wrappers from @/i18n/navigation instead.',
            },
          ],
        },
      ],

      'import-x/no-cycle': 'error',
      'import-x/no-default-export': 'error',
      'import-x/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
            'object',
            'type',
          ],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],

      'check-file/filename-naming-convention': [
        'error',
        {
          // Component file name must equal its parent folder (Button/Button.tsx)
          '**/components/([A-Za-z0-9]+)/([A-Za-z0-9]+).tsx': '<1>',
          '**/shared/ui/([A-Za-z0-9]+)/([A-Za-z0-9]+).tsx': '<1>',
          '**/shared/ui/icons/([A-Za-z0-9]+)/([A-Za-z0-9]+).tsx': '<1>',
          '**/hooks/use*.ts': 'CAMEL_CASE',
          '**/shared/lib/**/*.{ts,tsx}': 'KEBAB_CASE',
          '**/shared/config/**/*.{ts,tsx}': 'KEBAB_CASE',
          '**/i18n/**/*.{ts,tsx}': 'KEBAB_CASE',
          '**/types/**/*.ts': 'KEBAB_CASE',
        },
        {
          ignoreMiddleExtensions: true,
        },
      ],
      'check-file/folder-naming-convention': [
        'error',
        {
          // Feature/widget/shared roots stay kebab-case.
          // Component folder PascalCase is enforced via filename-naming-convention (<1> = parent folder).
          'src/features/*/': 'KEBAB_CASE',
          'src/widgets/*/': 'KEBAB_CASE',
          'src/shared/*/': 'KEBAB_CASE',
        },
      ],
      'check-file/no-index': [
        'error',
        {
          ignoreMiddleExtensions: true,
        },
      ],
      'check-file/folder-match-with-fex': [
        'error',
        {
          '**/components/**/*.tsx': '**/components/**/',
          '**/shared/ui/**/*.tsx': '**/shared/ui/**/',
        },
      ],

      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            {
              from: ['app', 'middleware', 'i18n'],
              allow: ['widget', 'feature-public', 'shared', 'i18n', 'feature'],
            },
            {
              from: ['widget'],
              allow: ['feature-public', 'shared', 'i18n'],
            },
            {
              // Same-feature composition: public components may import siblings and
              // co-located modules (e.g. *.module.scss typed as `feature`).
              // Cross-feature imports stay forbidden via feature capture match.
              from: { type: 'feature-public' },
              allow: [
                { to: { type: 'shared' } },
                { to: { type: 'i18n' } },
                {
                  to: {
                    type: 'feature-public',
                    captured: { feature: '{{ from.element.captured.feature }}' },
                  },
                },
                {
                  to: {
                    type: 'feature',
                    captured: { feature: '{{ from.element.captured.feature }}' },
                  },
                },
              ],
            },
            {
              from: { type: 'feature' },
              allow: [
                { to: { type: 'shared' } },
                { to: { type: 'i18n' } },
                {
                  to: {
                    type: 'feature',
                    captured: { feature: '{{ from.element.captured.feature }}' },
                  },
                },
                {
                  to: {
                    type: 'feature-public',
                    captured: { feature: '{{ from.element.captured.feature }}' },
                  },
                },
              ],
            },
            {
              from: ['shared'],
              allow: ['shared', 'i18n'],
            },
          ],
        },
      ],
      'boundaries/external': [
        'error',
        {
          default: 'allow',
        },
      ],
    },
  },
  {
    files: clientAllowedGlobs,
    rules: {
      'no-restricted-syntax': 'off',
    },
  },
  {
    files: [
      'src/app/**/{page,layout,loading,error,not-found,template,default,route}.{ts,tsx}',
      'src/app/**/{robots,sitemap,manifest,opengraph-image,twitter-image,icon,apple-icon}.{ts,tsx,js}',
      'src/middleware.ts',
      'src/i18n/request.ts',
      'next.config.ts',
      'tailwind.config.ts',
      'vitest.config.ts',
      'knip.config.ts',
    ],
    rules: {
      'import-x/no-default-export': 'off',
    },
  },
  {
    files: ['src/i18n/request.ts', 'src/app/**/*.{ts,tsx}'],
    rules: {
      // next-intl still documents setRequestLocale for static rendering;
      // root-params migration is tracked separately.
      '@typescript-eslint/no-deprecated': 'off',
    },
  },
  {
    files: ['**/*.{test,spec}.{ts,tsx}'],
    plugins: {
      vitest,
      'testing-library': testingLibrary,
    },
    rules: {
      ...vitest.configs.recommended.rules,
      ...testingLibrary.configs['flat/react'].rules,
      'react/jsx-no-literals': 'off',
      'check-file/folder-match-with-fex': 'off',
      'boundaries/element-types': 'off',
    },
  },
  {
    files: ['tests/visual/**/*.{ts,tsx}', 'tests/e2e/**/*.{ts,tsx}', '**/*.spec.ts'],
    plugins: {
      playwright,
    },
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      // Playwright specs are not Vitest unit tests.
      'vitest/expect-expect': 'off',
      'vitest/valid-title': 'off',
      'vitest/valid-expect': 'off',
      'playwright/expect-expect': ['error', { assertFunctionNames: ['expect', 'expectSeoShell'] }],
    },
  },
  {
    files: ['src/shared/lib/not-found.ts'],
    rules: {
      'no-restricted-imports': 'off',
    },
  },
  {
    files: ['src/types/intl.d.ts', 'src/types/assets.d.ts'],
    rules: {
      '@typescript-eslint/consistent-type-definitions': 'off',
      '@typescript-eslint/consistent-type-imports': 'off',
      '@typescript-eslint/no-empty-object-type': 'off',
      'import-x/no-default-export': 'off',
    },
  },
  {
    files: ['src/app/**/*.{ts,tsx}'],
    rules: {
      'check-file/folder-match-with-fex': 'off',
      'check-file/filename-naming-convention': 'off',
      'check-file/folder-naming-convention': 'off',
    },
  },
  {
    files: ['tools/**/*.{ts,mjs,js}', '*.config.{ts,mjs,js}', 'vitest.setup.ts'],
    rules: {
      'check-file/filename-naming-convention': 'off',
      'check-file/folder-naming-convention': 'off',
      'check-file/folder-match-with-fex': 'off',
      'check-file/no-index': 'off',
      'boundaries/element-types': 'off',
      'import-x/no-default-export': 'off',
      'no-console': 'off',
      '@typescript-eslint/no-floating-promises': 'off',
    },
  },
];

export default tseslint.config(...config);
