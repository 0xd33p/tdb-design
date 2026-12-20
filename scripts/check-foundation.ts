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

const exactVersionPattern = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/
const isExactVersion = (value: string) => exactVersionPattern.test(value)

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

const readJsonFile = <T>(fullPath: string, label: string, fallback: T): T => {
  if (!existsSync(fullPath)) {
    return fallback
  }
  const content = readFileSync(fullPath, 'utf8')
  if (!content.trim()) {
    return fallback
  }
  try {
    return JSON.parse(content) as T
  } catch {
    failures.push(`${label}: invalid JSON`)
    return fallback
  }
}

const readJson = <T>(relativePath: string, fallback: T): T =>
  readJsonFile(join(foundationRoot, relativePath), `foundation/${relativePath}`, fallback)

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

const componentsJson = readJsonFile<{ aliases?: Record<string, string> }>(
  join(root, 'components.json'),
  'components.json',
  {},
)
const componentAliasKeys = Object.keys(componentsJson.aliases ?? {}).sort()
if (
  componentAliasKeys.join(',') !== aliasKeys.join(',') ||
  aliasKeys.some((key) => componentsJson.aliases?.[key] !== aliases[key])
) {
  failures.push('components.json: aliases must match foundation/aliases.json')
}

const indexCssPath = join(root, 'src', 'index.css')
const indexCss = existsSync(indexCssPath) ? readFileSync(indexCssPath, 'utf8') : ''
if (!/@import\s+['"]\.\.\/foundation\/tokens\.css['"]/.test(indexCss)) {
  failures.push('src/index.css: must import ../foundation/tokens.css')
}

const viteConfigPath = join(root, 'vite.config.ts')
const viteConfig = existsSync(viteConfigPath) ? readFileSync(viteConfigPath, 'utf8') : ''
const importsSharedPlugins =
  /import\s*\{[^}]*\bsharedPlugins\b[^}]*\}\s*from\s*['"]\.\/foundation\/vite\.shared\.ts['"]/.test(
    viteConfig,
  )
const usesSharedPlugins = /\bsharedPlugins\s*\(/.test(viteConfig)
if (!importsSharedPlugins || !usesSharedPlugins) {
  failures.push('vite.config.ts: must import and use sharedPlugins from ./foundation/vite.shared.ts')
}

for (const file of ['tsconfig.app.json', 'tsconfig.node.json']) {
  const config = readJsonFile<{ extends?: unknown }>(join(root, file), file, {})
  if (config.extends !== './foundation/tsconfig.base.json') {
    failures.push(`${file}: must extend ./foundation/tsconfig.base.json`)
  }
}

const versions = readJson<Record<string, string>>('versions.json', {})
const packageJson = readJsonFile<{
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
}>(join(root, 'package.json'), 'package.json', {})
const declared = {
  ...packageJson.dependencies,
  ...packageJson.devDependencies,
}

for (const [name, version] of Object.entries(versions)) {
  if (!isExactVersion(version)) {
    failures.push(`foundation/versions.json: ${name} "${version}" must be an exact version`)
  }

  const spec = declared[name]
  if (spec !== version) {
    failures.push(`package.json: ${name} is "${spec ?? 'missing'}", foundation pins "${version}"`)
  }
  if (spec !== undefined && !isExactVersion(spec)) {
    failures.push(`package.json: ${name} "${spec}" must be an exact version`)
  }

  const installedPath = join(root, 'node_modules', name, 'package.json')
  if (!existsSync(installedPath)) {
    failures.push(`node_modules/${name}: missing, foundation pins "${version}"`)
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
