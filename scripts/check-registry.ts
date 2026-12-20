import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const root = process.cwd()
const registryRoot = join(root, 'registry')
const themeRoot = join(registryRoot, 'themes')
const failures: string[] = []

const sourceExtensions = new Set(['.ts', '.tsx'])
const componentLayer = join(registryRoot, 'components')
const expectedLayerTypes: Record<string, string> = {
  components: 'registry:component',
  blocks: 'registry:block',
}
const requiredThemeTokens = [
  'background',
  'foreground',
  'card',
  'card-foreground',
  'popover',
  'popover-foreground',
  'primary',
  'primary-foreground',
  'secondary',
  'secondary-foreground',
  'muted',
  'muted-foreground',
  'accent',
  'accent-foreground',
  'destructive',
  'border',
  'input',
  'ring',
  'chart-1',
  'chart-2',
  'chart-3',
  'chart-4',
  'chart-5',
  'sidebar',
  'sidebar-foreground',
  'sidebar-primary',
  'sidebar-primary-foreground',
  'sidebar-accent',
  'sidebar-accent-foreground',
  'sidebar-border',
  'sidebar-ring',
  'success',
  'danger',
  'danger-foreground',
  'warning',
  'info',
]

function walk(directory: string, files: string[] = []) {
  for (const entry of readdirSync(directory)) {
    const fullPath = join(directory, entry)
    if (statSync(fullPath).isDirectory()) {
      walk(fullPath, files)
    } else {
      files.push(fullPath)
    }
  }
  return files
}

const colorPatterns = [
  /#[0-9a-fA-F]{3,8}\b/,
  /\b(?:oklch|rgb|rgba|hsl|hsla)\(/,
  /\b(?:bg|text|border|fill|stroke|ring|from|via|to)-(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone)-\d+/,
  /\b(?:bg|text|border|fill|stroke|ring|from|via|to)-(?:white|black)\b/,
  /\b(?:bg|text|border|fill|stroke|ring)-\[(?:#|rgb|hsl|oklch)[^\]]*\]/,
  /\b(?:luma|lyra|maia|mira|nova|rhea|vega)\b/,
  /\bdata-brand\b/,
]

const storyTitlePattern =
  /title:\s*["'](?:Component|Block)\/Application\/[A-Za-z0-9][^"']*["']/

const menuSurfaceComponents = [
  'DropdownMenuContent',
  'DropdownMenuRadioGroup',
  'DropdownMenuRadioItem',
  'DropdownMenuItem',
  'DropdownMenuCheckboxItem',
  'DropdownMenuLabel',
  'DropdownMenuSubTrigger',
  'DropdownMenuSubContent',
  'PopoverContent',
  'SelectContent',
  'SelectItem',
  'SelectTrigger',
  'ContextMenuContent',
  'ContextMenuItem',
  'ComboboxContent',
  'ComboboxItem',
]
const menuSurfaceTagPattern = new RegExp(
  `<(${menuSurfaceComponents.join('|')})\\b`,
  'g',
)
const menuSurfaceStylePattern =
  /^(?:rounded(?:-|$)|shadow(?:-|$)|border(?:-|$)|ring(?:-|$)|(?:min-|max-)?h(?:-|$)|size(?:-|$)|p[xytrbl]?(?:-|$)|text-(?:xs|sm|base|lg|xl|[2-9]xl)(?:-|$)|bg(?:-|$)|font(?:-|$))/
const stateVariantPattern = /^(?:data-|aria-|focus|hover|active|disabled|checked|open|selected)/

function tagEnd(source: string, start: number) {
  let index = start
  let depth = 0
  let quote: string | null = null
  let escaped = false
  while (index < source.length) {
    const character = source[index]
    if (quote) {
      if (escaped) {
        escaped = false
      } else if (character === '\\') {
        escaped = true
      } else if (character === quote) {
        quote = null
      }
    } else if (character === '"' || character === "'") {
      quote = character
    } else if (character === '{') {
      depth += 1
    } else if (character === '}') {
      depth -= 1
    } else if (character === '>' && depth === 0) {
      return index + 1
    }
    index += 1
  }
  return source.length
}

function menuSurfaceStyleFailures(path: string, source: string) {
  const results: string[] = []
  for (const match of source.matchAll(menuSurfaceTagPattern)) {
    const start = match.index ?? 0
    const tag = source.slice(start, tagEnd(source, start + match[0].length))
    const className = tag.match(
      /\bclassName\s*=\s*(?:"([^"]*)"|'([^']*)'|\{`([^`]*)`\})/,
    )
    const classes = className?.[1] ?? className?.[2] ?? className?.[3]
    if (!classes || classes.includes('${')) {
      continue
    }
    for (const token of classes.split(/\s+/)) {
      const prefix = token.slice(0, token.lastIndexOf(':'))
      if (prefix && stateVariantPattern.test(prefix)) {
        continue
      }
      const utility = token.slice(token.lastIndexOf(':') + 1)
      if (menuSurfaceStylePattern.test(utility)) {
        const line = source.slice(0, start).split('\n').length
        results.push(
          `${path}:${line}: ${match[1]} must use shadcn default style, remove "${token}"`,
        )
      }
    }
  }
  return results
}

for (const file of walk(registryRoot)) {
  const extension = file.slice(file.lastIndexOf('.'))
  const path = relative(root, file)

  if (extension === '.json') {
    const content = readFileSync(file, 'utf8')
    const isThemeFile = file.startsWith(`${themeRoot}${sep}`)
    if (!isThemeFile) {
      for (const pattern of colorPatterns) {
        if (pattern.test(content)) {
          failures.push(`${path}: hardcoded color or preset token matches ${pattern}`)
        }
      }
    }
    if (file.endsWith('/registry.json')) {
      const itemRegistry = JSON.parse(content) as {
        items?: {
          name?: string
          type?: string
          cssVars?: {
            light?: Record<string, string>
            dark?: Record<string, string>
          }
          files?: { path?: string; target?: string }[]
        }[]
      }
      if (isThemeFile) {
        const themeName = relative(themeRoot, file).split(sep)[0]
        for (const item of itemRegistry.items ?? []) {
          if (item.type !== 'registry:theme') {
            failures.push(`${path}: theme items must use registry:theme`)
          }
          if (item.name !== themeName) {
            failures.push(`${path}: item name must match theme folder ${themeName}`)
          }
          for (const mode of ['light', 'dark'] as const) {
            for (const token of requiredThemeTokens) {
              if (!item.cssVars?.[mode]?.[token]) {
                failures.push(`${path}: missing ${token} token in ${mode} mode`)
              }
            }
          }
          if (!item.cssVars?.light?.radius) {
            failures.push(`${path}: missing radius token in light mode`)
          }
        }
      }
      const layer = relative(registryRoot, file).split(sep)[0]
      const expectedType = expectedLayerTypes[layer]
      for (const item of itemRegistry.items ?? []) {
        if (expectedType && item.type !== expectedType) {
          failures.push(`${path}: ${layer} items must use ${expectedType}`)
        }
        for (const itemFile of item.files ?? []) {
          if (itemFile.path?.includes('.stories.')) {
            failures.push(`${path}: stories must not be included in registry files`)
          }
          if (!itemFile.target) {
            failures.push(`${path}: file ${itemFile.path} must declare a target`)
          }
        }
      }
    }
    continue
  }

  if (!sourceExtensions.has(extension)) {
    continue
  }

  const content = readFileSync(file, 'utf8')

  if (/[ \t]+$/m.test(content) || content.endsWith('\n\n')) {
    failures.push(`${path}: trailing whitespace or blank line at end of file`)
  }

  if (file.endsWith('.stories.tsx') && !storyTitlePattern.test(content)) {
    failures.push(
      `${path}: Storybook title must use Component/Application/<Name> or Block/Application/<Name>`,
    )
  }

  if (file.startsWith(componentLayer)) {
    const importsBlock =
      /["']@\/registry\/blocks\//.test(content) ||
      /["'](?:\.\.\/)+blocks\//.test(content)
    if (importsBlock) {
      failures.push(`${path}: components must not import from blocks`)
    }
  }

  if (/\b(?:useEffect|useLayoutEffect)\b/.test(content)) {
    failures.push(`${path}: do not use useEffect or useLayoutEffect`)
  }

  if (!file.endsWith('.stories.tsx')) {
    failures.push(...menuSurfaceStyleFailures(path, content))
  }

  for (const pattern of colorPatterns) {
    if (pattern.test(content)) {
      failures.push(`${path}: hardcoded color or preset token matches ${pattern}`)
    }
  }
}

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exit(1)
}

console.log('Registry checks passed.')
