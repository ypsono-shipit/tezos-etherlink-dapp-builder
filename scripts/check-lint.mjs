import { ESLint } from 'eslint'
import path from 'node:path'

const root = process.cwd()
const eslint = new ESLint({
  cwd: root,
  overrideConfigFile: path.join(root, 'eslint.config.js'),
})

const results = await eslint.lintFiles(['.'])
const problems = ESLint.getErrorResults(results)
const warnings = results.filter((result) => result.warningCount > 0)
if (problems.length || warnings.length) {
  const formatter = await eslint.loadFormatter('stylish')
  console.error(await formatter.format(results))
  process.exit(1)
}

const pastMistake = [
  "import { useEffect } from 'react'",
  'export function Bad({ title }: { title: string }) {',
  '  useEffect(() => { document.title = title }, [title])',
  '  return null',
  '}',
  '',
].join('\n')

const proof = await eslint.lintText(pastMistake, {
  filePath: path.join(root, 'src/direct-document-title.tsx'),
})
const messages = proof.flatMap((result) => result.messages.map((message) => message.message))
if (!messages.some((message) => message.includes('usePageTitle'))) {
  console.error('page title rule did not reject a direct document.title write')
  console.error(messages.join('\n') || '(no lint messages)')
  process.exit(1)
}

const conditionalHook = [
  "import { useState } from 'react'",
  'export function Bad({ on }: { on: boolean }) {',
  '  if (on) useState(0)',
  '  return null',
  '}',
  '',
].join('\n')

const hooksProof = await eslint.lintText(conditionalHook, {
  filePath: path.join(root, 'src/conditional-hook.tsx'),
})
const hookRules = hooksProof.flatMap((result) => result.messages.map((message) => message.ruleId))
if (!hookRules.includes('react-hooks/rules-of-hooks')) {
  console.error('rules-of-hooks did not reject a conditional useState')
  console.error(hookRules.filter(Boolean).join('\n') || '(no lint messages)')
  process.exit(1)
}

console.log('lint check passed')
