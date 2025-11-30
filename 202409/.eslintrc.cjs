/* eslint-env node */
require('@rushstack/eslint-patch/modern-module-resolution')

module.exports = {
  root: true,
  "env": {
    "node": true,
    "commonjs": true
  },
  'extends': [
    'plugin:vue/vue3-essential',
    'eslint:recommended',
    '@vue/eslint-config-prettier/skip-formatting'
  ],
  rules:{
    'vue/multi-word-component-names': 'off',
    'no-extra-boolean-cast' : 'off',
    'no-constant-condition': ["error", { "checkLoops": "allExceptWhileTrue" }]
  },
  parserOptions: {
    ecmaVersion: 'latest'
  }
}
