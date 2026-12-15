import { readFileSync, writeFileSync } from 'node:fs'

const file = process.argv[2]

if (!file) {
  console.error('Usage: bun clean-storybook-vite-config.ts <vite.config.ts>')
  process.exit(1)
}

const lines = readFileSync(file, 'utf8').split('\n')
const cleaned = lines
  .filter((line) => {
    const trimmed = line.trim()
    if (trimmed.startsWith('//') && !trimmed.startsWith('///')) return false
    if (/^import\s+path\s+from\s+['"]node:path['"];?\s*$/.test(trimmed)) return false
    return true
  })
  .map((line) => {
    const trimmedEnd = line.replace(/\s+$/, '')
    return trimmedEnd.endsWith(';') ? trimmedEnd.slice(0, -1) : trimmedEnd
  })

let text = cleaned.join('\n')
text = text.replace(/path\.join\(import\.meta\.dirname, '\.storybook'\)/g, "resolve(import.meta.dirname, '.storybook')")
text = text.replace(
  `        plugins: [
          storybookTest({ configDir: resolve(import.meta.dirname, '.storybook') }),
        ],`,
  `        plugins: [storybookTest({ configDir: resolve(import.meta.dirname, '.storybook') })],`,
)

writeFileSync(file, text.endsWith('\n') ? text : `${text}\n`)
