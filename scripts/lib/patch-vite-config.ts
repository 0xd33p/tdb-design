import { readFileSync, writeFileSync } from 'node:fs'

const file = process.argv[2]

if (!file) {
  console.error('Usage: bun patch-vite-config.ts <vite.config.ts>')
  process.exit(1)
}

let text = readFileSync(file, 'utf8')

if (!text.includes('@tailwindcss/vite')) {
  text = `import { resolve } from 'node:path'\nimport tailwindcss from '@tailwindcss/vite'\n${text}`
}

if (!text.includes('tailwindcss()')) {
  const pluginsPattern = /plugins:\s*\[([^\]]*)\]/

  if (!pluginsPattern.test(text)) {
    console.error('Could not find plugins array in vite.config.ts')
    process.exit(1)
  }

  text = text.replace(pluginsPattern, (_match, plugins: string) => {
    const entries = plugins.trim()
    return `plugins: [${entries ? `${entries}, ` : ''}tailwindcss()]`
  })
}

if (!text.includes('resolve: {')) {
  const closingIndex = text.lastIndexOf('\n})')

  if (closingIndex === -1) {
    console.error('Could not find defineConfig closing in vite.config.ts')
    process.exit(1)
  }

  const before = text.slice(0, closingIndex).replace(/\s+$/, '')
  const after = text.slice(closingIndex + 3)
  const comma = before.endsWith(',') ? '' : ','

  text = `${before}${comma}\n  resolve: {\n    alias: {\n      '@': resolve(import.meta.dirname, './src'),\n    },\n  },\n})${after}`
}

writeFileSync(file, text)
