/** @type {import('stylelint').Config} */
const config = {
  extends: ['stylelint-config-standard-scss', 'stylelint-config-recess-order'],
  ignoreFiles: ['legacy/**/*', 'node_modules/**/*', '.next/**/*', 'public/**/*', 'src/assets/**/*'],
  rules: {
    'selector-class-pattern': [
      '^[a-z][a-zA-Z0-9]+$',
      {
        message: 'Expected class selector to be camelCase',
      },
    ],
    'max-nesting-depth': 3,
    'declaration-no-important': true,
    'selector-pseudo-class-no-unknown': [
      true,
      {
        ignorePseudoClasses: ['global'],
      },
    ],
    'selector-disallowed-list': ['/::v-deep/', '/:deep/', '/>>>/'],
    'scss/at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['tailwind', 'apply', 'layer', 'config', 'screen', 'use', 'forward'],
      },
    ],
    'at-rule-no-unknown': null,
    // Preserve legacy token/keyframe names from Nuxt abstracts.
    'keyframes-name-pattern': null,
    'scss/at-mixin-pattern': null,
    'scss/dollar-variable-empty-line-before': null,
    'color-hex-length': null,
    'media-feature-range-notation': null,
    'at-rule-empty-line-before': null,
  },
};

export default config;
