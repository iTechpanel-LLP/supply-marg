import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import { reactRefresh } from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', '.next/**']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      // shadcn/ui files export their variant helpers next to the component.
      reactRefresh.configs.next({ allowExportNames: ['metadata', 'viewport', 'size', 'contentType', 'alt', 'badgeVariants', 'buttonVariants'] }),
    ],
    languageOptions: {
      // Next.js inlines process.env.NEXT_PUBLIC_* into client code.
      globals: { ...globals.browser, process: 'readonly' },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
