import { readFileSync, writeFileSync } from 'node:fs'

const file = process.argv[2]

if (!file) {
  console.error('Usage: bun remove-favicon.ts <index.html>')
  process.exit(1)
}

const html = readFileSync(file, 'utf8')
const updated = html.replace(/^[ \t]*<link[^>]*rel="icon"[^>]*>\r?\n/m, '')

writeFileSync(file, updated)
