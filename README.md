# prettier-config-hunterparcells

My [Prettier](https://prettier.io) config, usable directly or through ESLint.

## Requirements

- Node.js 20.19+, 22.13+ or 24+
- Prettier 3.6 or newer
- ESLint 10

## Usage

### With ESLint

Made to be used with [`eslint-config-hunterparcells`](https://github.com/hparcells/eslint-config-hunterparcells). `eslint-plugin-prettier` and `eslint-config-prettier` are included, so you don't need to install them.

```sh
npm install -D eslint typescript prettier eslint-config-hunterparcells prettier-config-hunterparcells
```

```js
// eslint.config.mjs
import { defineConfig } from 'eslint/config';
import hunterparcells from 'eslint-config-hunterparcells';
import hunterparcellsPrettier from 'prettier-config-hunterparcells/eslint';

export default defineConfig([hunterparcells, hunterparcellsPrettier]);
```

Keep `hunterparcellsPrettier` last, so it can turn off rules that conflict with Prettier. For Next.js, import `eslint-config-hunterparcells/next` instead.

### With Prettier

Add this to your `package.json` so that the Prettier CLI and editor extensions use the same options:

```json
{
  "prettier": "prettier-config-hunterparcells"
}
```

### Overriding options

ESLint and Prettier need the same overrides. Put them in a Prettier config file:

```js
// prettier.config.mjs
import hunterparcells from 'prettier-config-hunterparcells';

export default {
  ...hunterparcells,
  printWidth: 80
};
```

Then pass that file to the ESLint rule:

```js
// eslint.config.mjs
import { defineConfig } from 'eslint/config';
import hunterparcells from 'eslint-config-hunterparcells';
import hunterparcellsPrettier from 'prettier-config-hunterparcells/eslint';
import prettierConfig from './prettier.config.mjs';

export default defineConfig([
  hunterparcells,
  hunterparcellsPrettier,
  {
    rules: {
      'prettier/prettier': ['error', prettierConfig]
    }
  }
]);
```

## License

[MIT](LICENSE)
