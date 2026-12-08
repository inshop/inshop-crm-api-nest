import tseslint from 'typescript-eslint';

export default [
  {
    ignores: ['dist', 'coverage', 'node_modules', 'scripts/checks/fixtures'],
  },
  {
    files: ['**/*.ts', '**/*.mts'],
    languageOptions: { parser: tseslint.parser },
    rules: {
      'max-lines': [
        'error',
        { max: 400, skipBlankLines: true, skipComments: true },
      ],
      complexity: ['error', 20],
    },
  },
];
