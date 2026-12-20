import { spawnSync } from 'node:child_process'
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, posix, relative, resolve, sep } from 'node:path'

type RegistryFile = {
  path?: string
  content?: string
  type?: string
  target?: string
}

type RegistryItem = {
  name?: string
  type?: string
  registryDependencies?: string[]
  files?: RegistryFile[]
}

const root = process.cwd()
const builtRoot = join(root, 'public', 'r')
const presetRoot = join(root, 'src', 'components', 'ui', 'presets', 'mira')
const failures: string[] = []
const packagePrefix = '0xd33p/tdb-design/'

function itemDirectoryFromPath(path: string) {
  const parts = path.split('/')
  if (parts[0] === 'ui' || parts[0] === 'lib' || parts[0] === 'hooks') {
    return null
  }
  if (parts[0] === 'blocks') {
    return parts.length > 2 ? `blocks/${parts[1]}` : null
  }
  return parts.length > 1 ? parts[0] : null
}

function itemDirectoryFromTarget(target: string | undefined) {
  if (!target?.startsWith('@components/')) {
    return null
  }
  return itemDirectoryFromPath(target.slice('@components/'.length))
}

function collectDependencyClosure(name: string, items: Map<string, RegistryItem>) {
  const closure = new Set<string>()
  const pending = [name]
  while (pending.length > 0) {
    const current = pending.pop()
    if (!current || closure.has(current)) {
      continue
    }
    closure.add(current)
    for (const dependency of items.get(current)?.registryDependencies ?? []) {
      if (dependency.startsWith(packagePrefix)) {
        pending.push(dependency.slice(packagePrefix.length))
      }
    }
  }
  return closure
}

function walk(directory: string, files: string[] = []) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name)
    if (entry.isDirectory()) {
      walk(fullPath, files)
    } else {
      files.push(fullPath)
    }
  }
  return files
}

function resolveTarget(target: string | undefined, fixtureRoot: string) {
  if (!target) {
    return null
  }
  const mappings: [string, string][] = [
    ['@components/', 'src/components/'],
    ['@ui/', 'src/components/ui/'],
    ['@lib/', 'src/lib/'],
    ['@hooks/', 'src/hooks/'],
  ]
  for (const [prefix, base] of mappings) {
    if (!target.startsWith(prefix)) {
      continue
    }
    const candidate = resolve(fixtureRoot, base, target.slice(prefix.length))
    if (candidate.startsWith(fixtureRoot + sep)) {
      return candidate
    }
    return null
  }
  return null
}

function resolvePreset(relativePath: string) {
  const candidates = [
    relativePath,
    `${relativePath}.tsx`,
    `${relativePath}.ts`,
    `${relativePath}/index.tsx`,
    `${relativePath}/index.ts`,
  ]
  for (const candidate of candidates) {
    const absolute = resolve(presetRoot, candidate)
    if (!absolute.startsWith(presetRoot + sep)) {
      continue
    }
    if (!existsSync(absolute) || !statSync(absolute).isFile()) {
      continue
    }
    return relative(presetRoot, absolute).split(sep).join('/')
  }
  return null
}

const build = spawnSync('bun', ['run', 'registry:build'], {
  cwd: root,
  stdio: 'inherit',
})
if (build.error) {
  console.error(`Could not run registry:build: ${build.error.message}`)
  process.exit(1)
}
if (build.status !== 0) {
  console.error('registry:build failed.')
  process.exit(1)
}
if (!existsSync(builtRoot)) {
  console.error('public/r is missing after registry:build.')
  process.exit(1)
}

for (const file of walk(builtRoot)) {
  if (readFileSync(file, 'utf8').includes('@/registry/')) {
    failures.push(`${relative(root, file)}: contains @/registry/`)
  }
}

const items = new Map<string, RegistryItem>()
for (const file of walk(builtRoot)) {
  if (!file.endsWith('.json')) {
    continue
  }
  const path = relative(root, file)
  let data: unknown
  try {
    data = JSON.parse(readFileSync(file, 'utf8'))
  } catch {
    failures.push(`${path}: invalid JSON`)
    continue
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    continue
  }
  const item = data as RegistryItem
  if (!item.type || item.type === 'registry:theme') {
    continue
  }
  if (typeof item.name !== 'string' || !Array.isArray(item.files)) {
    failures.push(`${path}: invalid registry item`)
    continue
  }
  if (items.has(item.name)) {
    failures.push(`${path}: duplicate registry item name "${item.name}"`)
    continue
  }
  items.set(item.name, item)
}

if (items.size === 0) {
  failures.push('public/r: no non-theme registry items found')
}

const directoryOwners = new Map<string, string>()
for (const [name, item] of items) {
  for (const file of item.files ?? []) {
    const directory = itemDirectoryFromTarget(file.target)
    if (directory && !directoryOwners.has(directory)) {
      directoryOwners.set(directory, name)
    }
  }
}

const importPattern = /(?:from\s+|import\s*\(\s*|import\s*)['"]([^'"]+)['"]/g
const sourceFilePattern = /\.(?:[cm]?[jt]sx?)$/
const reportedImportFailures = new Set<string>()

for (const [name, item] of items) {
  const closure = collectDependencyClosure(name, items)
  for (const file of item.files ?? []) {
    if (!file.target || !sourceFilePattern.test(file.target) || typeof file.content !== 'string') {
      continue
    }
    const ownDirectory = itemDirectoryFromTarget(file.target)
    for (const match of file.content.matchAll(importPattern)) {
      const specifier = match[1]
      let importedDirectory: string | null = null
      if (specifier.startsWith('@/components/')) {
        importedDirectory = itemDirectoryFromPath(specifier.slice('@/components/'.length))
      } else if (specifier.startsWith('@/lib/') || specifier.startsWith('@/hooks/')) {
        continue
      } else if (specifier.startsWith('.') && file.target.startsWith('@components/')) {
        const targetPath = file.target.slice('@components/'.length)
        const resolved = posix.normalize(posix.join(posix.dirname(targetPath), specifier))
        if (!resolved.startsWith('..')) {
          importedDirectory = itemDirectoryFromPath(resolved)
        }
      }
      if (!importedDirectory || importedDirectory === ownDirectory) {
        continue
      }
      const dependencyName =
        directoryOwners.get(importedDirectory) ??
        (importedDirectory.startsWith('blocks/')
          ? importedDirectory.slice('blocks/'.length)
          : importedDirectory)
      if (closure.has(dependencyName)) {
        continue
      }
      const key = `${name}:${importedDirectory}`
      if (reportedImportFailures.has(key)) {
        continue
      }
      reportedImportFailures.add(key)
      failures.push(
        `${name}: imports ${importedDirectory} without declaring it in registryDependencies`,
      )
    }
  }
}

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exit(1)
}

const fixture = mkdtempSync(join(tmpdir(), 'tdb-consumer-install-'))
let materializedFiles = 0
const materializedTargets = new Map<string, string>()

try {
  const queuedItems = new Set<string>()
  const itemQueue: string[] = []
  const presetQueue: string[] = []
  const copiedPresets = new Set<string>()

  const enqueueItem = (name: string, requestedBy = 'registry') => {
    if (!items.has(name)) {
      failures.push(`${requestedBy}: missing built registry item public/r/${name}.json`)
      return
    }
    if (queuedItems.has(name)) {
      return
    }
    queuedItems.add(name)
    itemQueue.push(name)
  }

  const queuePreset = (dependency: string, requestedBy: string) => {
    const found = resolvePreset(dependency)
    if (!found) {
      failures.push(
        `${requestedBy}: missing preset file src/components/ui/presets/mira/${dependency}.tsx for dependency "${dependency}"`,
      )
      return
    }
    presetQueue.push(found)
  }

  for (const name of [...items.keys()].sort()) {
    enqueueItem(name)
  }

  while (itemQueue.length > 0) {
    const name = itemQueue.shift()
    if (!name) {
      continue
    }
    const item = items.get(name)
    if (!item) {
      continue
    }
    for (const file of item.files ?? []) {
      const destination = resolveTarget(file.target, fixture)
      if (!destination) {
        failures.push(`${name}: unsupported target "${file.target ?? ''}"`)
        continue
      }
      if (typeof file.content !== 'string') {
        failures.push(`${name}: ${file.target} has no file content`)
        continue
      }
      if (materializedTargets.has(destination)) {
        failures.push(
          `${name}: duplicate target "${file.target}" already written by ${materializedTargets.get(destination)}`,
        )
        continue
      }
      materializedTargets.set(destination, name)
      mkdirSync(dirname(destination), { recursive: true })
      writeFileSync(destination, file.content)
      materializedFiles += 1
    }
    for (const dependency of item.registryDependencies ?? []) {
      if (dependency.startsWith(packagePrefix)) {
        enqueueItem(dependency.slice(packagePrefix.length), name)
      } else {
        queuePreset(dependency, name)
      }
    }
  }

  while (presetQueue.length > 0) {
    const relativePath = presetQueue.shift()
    if (!relativePath || copiedPresets.has(relativePath)) {
      continue
    }
    copiedPresets.add(relativePath)
    const sourcePath = join(presetRoot, relativePath)
    const destinationPath = join(
      fixture,
      'src',
      'components',
      'ui',
      relativePath,
    )
    mkdirSync(dirname(destinationPath), { recursive: true })
    copyFileSync(sourcePath, destinationPath)
    const source = readFileSync(sourcePath, 'utf8')
    const relativeSpecifierPattern =
      /(?:from\s+|import\s*\(\s*|import\s*)['"](\.[^'"]+)['"]/g
    for (const match of source.matchAll(relativeSpecifierPattern)) {
      const specifier = match[1]
      const sourceDirectory = relativePath.includes('/')
        ? relativePath.slice(0, relativePath.lastIndexOf('/'))
        : ''
      const joined = sourceDirectory ? `${sourceDirectory}/${specifier}` : specifier
      const resolved = resolvePreset(joined)
      if (!resolved) {
        failures.push(
          `src/components/ui/presets/mira/${relativePath}: missing preset file for relative import "${specifier}"`,
        )
        continue
      }
      presetQueue.push(resolved)
    }
  }

  cpSync(join(root, 'src', 'lib'), join(fixture, 'src', 'lib'), {
    recursive: true,
  })
  cpSync(join(root, 'src', 'hooks'), join(fixture, 'src', 'hooks'), {
    recursive: true,
  })
  symlinkSync(join(root, 'node_modules'), join(fixture, 'node_modules'), 'dir')

  const tsconfig = {
    compilerOptions: {
      target: 'ES2023',
      lib: ['ES2023', 'DOM', 'DOM.Iterable'],
      module: 'ESNext',
      moduleResolution: 'bundler',
      jsx: 'react-jsx',
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      resolveJsonModule: true,
      allowImportingTsExtensions: true,
      allowArbitraryExtensions: true,
      verbatimModuleSyntax: true,
      types: ['vite/client'],
      paths: {
        '@/*': ['./src/*'],
      },
    },
    include: ['src'],
  }
  writeFileSync(
    join(fixture, 'tsconfig.json'),
    `${JSON.stringify(tsconfig, null, 2)}\n`,
  )

  if (failures.length === 0) {
    const typecheck = spawnSync(
      'bunx',
      ['tsc', '--noEmit', '-p', join(fixture, 'tsconfig.json')],
      { cwd: root, stdio: 'inherit' },
    )
    if (typecheck.error) {
      failures.push(`Could not run bunx tsc: ${typecheck.error.message}`)
    } else if (typecheck.status !== 0) {
      failures.push('Consumer fixture typecheck failed.')
    }
  }

  if (failures.length === 0) {
    console.log(
      `Consumer install check passed: ${items.size} registry items, ${materializedFiles} files, ${copiedPresets.size} preset files.`,
    )
  }
} catch (error) {
  failures.push(error instanceof Error ? error.message : String(error))
} finally {
  rmSync(fixture, { recursive: true, force: true })
}

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exit(1)
}
