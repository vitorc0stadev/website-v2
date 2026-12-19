import rootConfig from '../../eslint.config.mjs';

/** @type {import('eslint').Linter.Config[]} */
const config = [
  ...rootConfig,
  {
    ignores: [],
  },
  {
    files: ['tools/lint-fixtures/cases/**/*.{ts,tsx}'],
    settings: {
      'boundaries/include': ['tools/lint-fixtures/cases/**/*.*', 'src/**/*.*'],
      'boundaries/elements': [
        { type: 'feature', pattern: 'tools/lint-fixtures/cases/feature-import-feature/*' },
        { type: 'feature', pattern: 'src/features/*' },
        {
          type: 'feature-public',
          pattern: 'src/features/*/components/*/*.tsx',
          mode: 'full',
        },
        { type: 'shared', pattern: 'src/shared/*' },
      ],
    },
    rules: {
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            {
              from: ['feature'],
              allow: ['shared'],
            },
          ],
        },
      ],
      'check-file/filename-naming-convention': 'off',
      'check-file/folder-naming-convention': 'off',
      'check-file/folder-match-with-fex': 'off',
      'import-x/no-unresolved': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'import-x/order': 'off',
    },
  },
];

export default config;
