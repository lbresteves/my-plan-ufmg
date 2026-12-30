import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import checkFile from 'eslint-plugin-check-file';
import noArbitraryTailwind from './eslint-rules/noArbitraryTailwind.js';

const DEEP_RELATIVE = {
  group: ['../../../*'],
  message: 'Use an alias (@features, @shared, @app) instead of a deep relative path.',
};

export default tseslint.config(
  { ignores: ['dist'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
      'check-file': checkFile,
      local: { rules: { 'no-arbitrary-tailwind': noArbitraryTailwind } },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/consistent-type-imports': 'error',
      'local/no-arbitrary-tailwind': 'error',
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@features/*/*'],
              message: 'Import a feature only through its index.ts (@features/<Feature>).',
            },
            DEEP_RELATIVE,
          ],
        },
      ],
    },
  },
  {
    // shared/ never knows any feature. Replaces the rule above, so it repeats the deep-relative one.
    files: ['src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['@features/*', '@app/*'], message: 'shared/ must not import features nor the app shell.' },
            DEEP_RELATIVE,
          ],
        },
      ],
    },
  },
  {
    // Components and screens in PascalCase; hooks and utils in camelCase
    files: ['src/**/*.tsx'],
    ignores: ['**/main.tsx', '**/router.tsx', '**/hooks/**', '**/utils/**'],
    rules: {
      'check-file/filename-naming-convention': [
        'error',
        { '**/*.tsx': 'PASCAL_CASE' },
        { ignoreMiddleExtensions: true },
      ],
    },
  },
);
