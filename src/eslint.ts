import { defineConfig } from 'eslint/config';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

import prettierConfig from './index.js';

const config = defineConfig([
  // Registers the plugin and turns off rules that conflict with Prettier.
  eslintPluginPrettierRecommended,
  {
    rules: {
      'prettier/prettier': ['error', prettierConfig]
    }
  }
]);

export default config;
