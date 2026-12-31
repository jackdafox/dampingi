import cloudflare from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [cloudflare],
  env: cloudflare.env,
  ignorePatterns: cloudflare.ignorePatterns,
  rules: {
    'eslint/curly': 'off',
    'eslint/no-constant-condition': 'off',
    'eslint/no-control-regex': 'off',
    'import/consistent-type-specifier-style': 'off',
    'import/no-namespace': 'off',
    'quality/no-unsafe-dictionary-type': 'off',
    'typescript/array-type': 'off',
    'typescript/no-floating-promises': 'off',
    'typescript/no-misused-promises': 'off',
    'typescript/no-unsafe-type-assertion': 'off',
  },
  overrides: [
    {
      files: [
        '**/*.{test,spec,integration,e2e}.{ts,tsx,mts,cts}',
        '**/__tests__/**/*.{ts,tsx,mts,cts}',
      ],
      rules: {
        'typescript/no-floating-promises': 'off',
      },
    },
  ],
});
