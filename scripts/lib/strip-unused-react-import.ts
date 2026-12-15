import { readFileSync, writeFileSync } from 'node:fs'

const files = process.argv.slice(2)

if (files.length === 0) {
  console.error('Usage: bun strip-unused-react-import.ts <files...>')
  process.exit(1)
}

const namespaceImport = /^import \* as React from (["'])react\1\r?\n/

for (const file of files) {
  const source = readFileSync(file, 'utf8')
  const match = namespaceImport.exec(source)

  if (!match) {
    continue
  }

  const rest = source.slice(match[0].length)

  if (/\bReact\./.test(rest)) {
    continue
  }

  writeFileSync(file, rest)
}
