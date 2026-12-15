import { readFileSync, writeFileSync } from 'node:fs'

const file = process.argv[2]

if (!file) {
  console.error('Usage: bun patch-tsconfig.ts <tsconfig.json>')
  process.exit(1)
}

type ObjectBounds = {
  open: number
  close: number
}

function findClosingBrace(text: string, open: number) {
  let depth = 0
  let inString = false
  let escaped = false

  for (let index = open; index < text.length; index++) {
    const char = text[index]

    if (inString) {
      if (escaped) escaped = false
      else if (char === '\\') escaped = true
      else if (char === '"') inString = false
      continue
    }

    if (char === '"') {
      inString = true
      continue
    }

    if (char === '/' && text[index + 1] === '/') {
      const end = text.indexOf('\n', index + 2)
      if (end === -1) return -1
      index = end
      continue
    }

    if (char === '/' && text[index + 1] === '*') {
      const end = text.indexOf('*/', index + 2)
      if (end === -1) return -1
      index = end + 1
      continue
    }

    if (char === '{') depth++
    else if (char === '}') {
      depth--
      if (depth === 0) return index
    }
  }

  return -1
}

function findObject(text: string, key: string): ObjectBounds | null {
  const match = new RegExp(`"${key}"\\s*:`).exec(text)
  if (!match) return null

  const open = text.indexOf('{', match.index + match[0].length)
  if (open === -1) return null

  const close = findClosingBrace(text, open)
  if (close === -1) return null

  return { open, close }
}

function insertProperty(text: string, bounds: ObjectBounds, property: string) {
  const closeLineStart = text.lastIndexOf('\n', bounds.close) + 1
  const closeIndent = text.slice(closeLineStart, bounds.close)
  const propertyIndent = `${closeIndent}  `
  const body = text.slice(bounds.open + 1, bounds.close)

  if (!body.trim()) {
    return `${text.slice(0, bounds.open + 1)}\n${propertyIndent}${property}\n${closeIndent}${text.slice(bounds.close)}`
  }

  const content = text.slice(0, bounds.close).replace(/\s+$/, '')
  const comma = content.endsWith(',') ? '' : ','

  return `${content}${comma}\n${propertyIndent}${property}\n${closeIndent}${text.slice(bounds.close)}`
}

let text = readFileSync(file, 'utf8')
const compilerOptions = findObject(text, 'compilerOptions')

if (compilerOptions) {
  const body = text.slice(compilerOptions.open + 1, compilerOptions.close)

  if (body.includes('"paths"')) {
    if (!body.includes('"@/*"')) {
      console.error(`paths already exists in ${file}; add the @/* alias manually`)
      process.exit(1)
    }
  } else {
    const closeLineStart = text.lastIndexOf('\n', compilerOptions.close) + 1
    const closeIndent = text.slice(closeLineStart, compilerOptions.close)
    const propertyIndent = `${closeIndent}  `
    const paths = `"paths": {\n${propertyIndent}  "@/*": ["./src/*"]\n${propertyIndent}}`

    text = insertProperty(text, compilerOptions, paths)
  }
} else {
  const open = text.indexOf('{')
  const close = findClosingBrace(text, open)

  if (open === -1 || close === -1) {
    console.error(`Could not find root object in ${file}`)
    process.exit(1)
  }

  const closeLineStart = text.lastIndexOf('\n', close) + 1
  const closeIndent = text.slice(closeLineStart, close)
  const propertyIndent = `${closeIndent}  `
  const compiler = `"compilerOptions": {\n${propertyIndent}  "paths": {\n${propertyIndent}    "@/*": ["./src/*"]\n${propertyIndent}  }\n${propertyIndent}}`

  text = insertProperty(text, { open, close }, compiler)
}

writeFileSync(file, text.endsWith('\n') ? text : `${text}\n`)
