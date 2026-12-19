/** @type {import('lint-staged').Configuration} */
const config = {
  '*.{js,jsx,ts,tsx,mjs,cjs}': (filenames) => {
    const filtered = filenames.filter((file) => !file.includes('tools/lint-fixtures/'));
    if (filtered.length === 0) {
      return [];
    }
    return [
      `eslint --fix --max-warnings 0 --no-warn-ignored ${filtered.join(' ')}`,
      `prettier --write ${filtered.join(' ')}`,
    ];
  },
  '*.{json,md,yml,yaml}': (filenames) => [`prettier --write ${filenames.join(' ')}`],
  '*.{css,scss}': (filenames) => [
    `stylelint --fix ${filenames.join(' ')}`,
    `prettier --write ${filenames.join(' ')}`,
  ],
};

export default config;
