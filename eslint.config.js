import reactHooks from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'

const files = ['src/**/*.{ts,tsx}', 'api/**/*.ts', 'scripts/**/*.{ts,tsx}', 'vite.config.ts']

const pageTitleMessage = 'Set the page title with usePageTitle from src/lib/usePageTitle.ts.'

const pageTitleWrites = [
  {
    selector: 'AssignmentExpression[left.type="MemberExpression"][left.object.name="document"][left.property.name="title"]',
    message: pageTitleMessage,
  },
  {
    selector: 'AssignmentExpression[left.type="MemberExpression"][left.object.type="MemberExpression"][left.object.object.name="window"][left.object.property.name="document"][left.property.name="title"]',
    message: pageTitleMessage,
  },
  {
    selector: 'AssignmentExpression[left.type="MemberExpression"][left.computed=true][left.object.name="document"][left.property.type="Literal"][left.property.value="title"]',
    message: pageTitleMessage,
  },
]

export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**', '.api-build/**', 'skill/**'] },
  {
    files,
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    rules: {
      'no-restricted-syntax': ['error', ...pageTitleWrites],
    },
  },
  {
    files,
    ...reactHooks.configs.flat.recommended,
    rules: {
      ...reactHooks.configs.flat.recommended.rules,
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  {
    files: ['src/lib/usePageTitle.ts'],
    rules: {
      'no-restricted-syntax': 'off',
    },
  },
)
