import { defineConfig } from 'eslint/config';
import hunterparcells from 'eslint-config-hunterparcells';
import hunterparcellsPrettier from 'prettier-config-hunterparcells/eslint';

export default defineConfig([hunterparcells, hunterparcellsPrettier]);
