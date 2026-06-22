import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'
import pluginPrettier from 'eslint-plugin-prettier'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  { ignores: ['dist/**', 'node_modules/**'] },

  // JS/TS 文件
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    plugins: { prettier: pluginPrettier },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.es2021 },
      parser: tseslint.parser,
    },
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      'eslint-config-prettier', // 关闭和prettier冲突的eslint规则
    ],
    rules: {
      'prettier/prettier': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },

  // Vue 文件
  {
    files: ['**/*.vue'],
    plugins: { vue: pluginVue, prettier: pluginPrettier },
    extends: [pluginVue.configs['flat/essential'], 'eslint-config-prettier'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
      globals: globals.browser,
    },
    rules: {
      'prettier/prettier': 'warn',
      'vue/multi-word-component-names': 'off',
    },
  },

  // 通用规则
  {
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'warn',
    },
  },
])
