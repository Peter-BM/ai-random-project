import js from '@eslint/js'
import vitest from '@vitest/eslint-plugin'
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import prettier from 'eslint-config-prettier/flat'

export default defineConfig([
  {
    files: ['**/*.{js,cjs,mjs,jsx}'],
    plugins: { js },
    extends: ['js/recommended'],
  },
  ...nextVitals,
  {
    files: ['**/*.{test,spec}.{js,cjs,mjs,jsx,ts,cts,mts,tsx}'],
    extends: [vitest.configs.recommended],
    rules: {
      'vitest/no-disabled-tests': 'error',
      'vitest/no-restricted-vi-methods': [
        'error',
        {
          doMock: null,
          fn: null,
          importMock: null,
          mock: null,
          spyOn: null,
          stubGlobal: null,
        },
      ],
    },
  },
  prettier,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])
