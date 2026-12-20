import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.cwd()
const outputRoot = join(root, 'public', 'r')
const failures: string[] = []
const replacements: [string, string][] = [
  ['@/registry/components/', '@/components/'],
  ['@/registry/blocks/', '@/components/blocks/'],
]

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

function rewriteValue(value: unknown): { value: unknown; changed: boolean } {
  if (typeof value === 'string') {
    let next = value
    for (const [from, to] of replacements) {
      next = next.replaceAll(from, to)
    }
    return { value: next, changed: next !== value }
  }
  if (Array.isArray(value)) {
    let changed = false
    const next = value.map((entry) => {
      const result = rewriteValue(entry)
      changed ||= result.changed
      return result.value
    })
    return { value: changed ? next : value, changed }
  }
  if (value && typeof value === 'object') {
    let changed = false
    const next: Record<string, unknown> = {}
    for (const [key, entry] of Object.entries(value)) {
      const result = rewriteValue(entry)
      changed ||= result.changed
      next[key] = result.value
    }
    return { value: changed ? next : value, changed }
  }
  return { value, changed: false }
}

if (!existsSync(outputRoot)) {
  console.error('public/r is missing; run shadcn build first.')
  process.exit(1)
}

let rewrittenFiles = 0
for (const file of walk(outputRoot)) {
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
  const result = rewriteValue(data)
  if (result.changed) {
    writeFileSync(file, JSON.stringify(result.value, null, 2))
    rewrittenFiles += 1
  }
}

for (const file of walk(outputRoot)) {
  if (readFileSync(file, 'utf8').includes('@/registry/')) {
    failures.push(`${relative(root, file)}: still contains @/registry/`)
  }
}

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exit(1)
}

console.log(`Rewrote consumer imports in ${rewrittenFiles} registry files.`)
