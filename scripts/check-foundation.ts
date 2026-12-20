import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const foundationRoot = join(root, 'foundation')
const failures: string[] = []

const canonicalAliases: Record<string, string> = {
  components: '@/components',
  utils: '@/lib/utils',
  ui: '@/components/ui',
  lib: '@/lib',
  hooks: '@/hooks',
}

const requiredFiles = [
  'tokens.css',
  'versions.json',
  'tsconfig.base.json',
  'vite.shared.ts',
  'aliases.json',
]

for (const file of requiredFiles) {
  if (!existsSync(join(foundationRoot, file))) {
    failures.push(`foundation/${file}: missing`)
  }
}

const readText = (relativePath: string) => {
  const fullPath = join(foundationRoot, relativePath)
  return existsSync(fullPath) ? readFileSync(fullPath, 'utf8') : ''
}

const readJson = <T>(relativePath: string, fallback: T): T => {
  const content = readText(relativePath)
  if (!content.trim()) {
    return fallback
  }
  try {
    return JSON.parse(content) as T
  } catch {
    failures.push(`foundation/${relativePath}: invalid JSON`)
    return fallback
  }
}

const tokens = readText('tokens.css')
if (!tokens.trim()) {
  failures.push('foundation/tokens.css: empty')
} else {
  for (const marker of ['@custom-variant dark', '@theme inline', ':root', '.dark', '@layer base']) {
    if (!tokens.includes(marker)) {
      failures.push(`foundation/tokens.css: missing ${marker}`)
    }
  }
}

const viteShared = readText('vite.shared.ts')
if (!viteShared.trim()) {
  failures.push('foundation/vite.shared.ts: empty')
} else {
  for (const plugin of ['@vitejs/plugin-react', '@tailwindcss/vite']) {
    if (!viteShared.includes(plugin)) {
      failures.push(`foundation/vite.shared.ts: missing ${plugin}`)
    }
  }
}

const tsconfigBase = readJson<{ compilerOptions?: Record<string, unknown> }>(
  'tsconfig.base.json',
  {},
)
if (!tsconfigBase.compilerOptions || Object.keys(tsconfigBase.compilerOptions).length === 0) {
  failures.push('foundation/tsconfig.base.json: missing compilerOptions')
}

const aliases = readJson<Record<string, string>>('aliases.json', {})
const aliasKeys = Object.keys(aliases).sort()
const canonicalKeys = Object.keys(canonicalAliases).sort()
if (
  aliasKeys.join(',') !== canonicalKeys.join(',') ||
  canonicalKeys.some((key) => aliases[key] !== canonicalAliases[key])
) {
  failures.push('foundation/aliases.json: must match canonical shadcn and TypeScript aliases')
}

const versions = readJson<Record<string, string>>('versions.json', {})
const packageJson = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
}
const declared = {
  ...packageJson.dependencies,
  ...packageJson.devDependencies,
}

for (const [name, version] of Object.entries(versions)) {
  const spec = declared[name]
  if (spec !== version) {
    failures.push(`package.json: ${name} is "${spec ?? 'missing'}", foundation pins "${version}"`)
  }

  const installedPath = join(root, 'node_modules', name, 'package.json')
  if (!existsSync(installedPath)) {
    continue
  }
  const installed = JSON.parse(readFileSync(installedPath, 'utf8')) as { version?: string }
  if (installed.version !== version) {
    failures.push(
      `node_modules/${name}: installed "${installed.version ?? 'unknown'}", foundation pins "${version}"`,
    )
  }
}

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exit(1)
}

console.log('Foundation checks passed.')
