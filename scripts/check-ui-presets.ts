import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  createPresetProxy,
  defaultPreset,
  presetNames,
  setActivePreset,
  type PresetName,
} from '../src/components/ui/preset-runtime'

const root = process.cwd()
const uiRoot = join(root, 'src/components/ui')
const presetsRoot = join(uiRoot, 'presets')
const failures: string[] = []

const directories = readdirSync(presetsRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

if (directories.join(',') !== [...presetNames].sort().join(',')) {
  failures.push(
    `src/components/ui/presets must contain exactly: ${presetNames.join(', ')}`,
  )
}

const filesIn = (directory: string) =>
  readdirSync(join(presetsRoot, directory))
    .filter((file) => file.endsWith('.tsx'))
    .sort()

const referenceFiles = filesIn(defaultPreset)
const buttonSources = new Set<string>()
const forbiddenIcon = /(?:@hugeicons|@phosphor-icons|@tabler\/icons|remixicon)/
const forbiddenFont = /from\s+["'](?:@fontsource|next\/font)/

for (const preset of presetNames) {
  if (!existsSync(join(presetsRoot, preset))) {
    continue
  }

  const files = filesIn(preset)
  if (files.join(',') !== referenceFiles.join(',')) {
    failures.push(`src/components/ui/presets/${preset} has different files from ${defaultPreset}`)
  }

  for (const file of files) {
    const sourcePath = join(presetsRoot, preset, file)
    const content = readFileSync(sourcePath, 'utf8')
    const relative = `src/components/ui/presets/${preset}/${file}`

    if (forbiddenIcon.test(content)) {
      failures.push(`${relative}: must use Lucide icons only`)
    }
    if (forbiddenFont.test(content)) {
      failures.push(`${relative}: must use Inter only`)
    }

    const wrapperPath = join(uiRoot, file)
    if (!existsSync(wrapperPath)) {
      failures.push(`src/components/ui/${file}: missing preset wrapper`)
      continue
    }
    const wrapper = readFileSync(wrapperPath, 'utf8')
    if (content.startsWith('"use client"') && !wrapper.startsWith('"use client"')) {
      failures.push(`src/components/ui/${file}: wrapper must preserve "use client"`)
    }
  }

  buttonSources.add(readFileSync(join(presetsRoot, preset, 'button.tsx'), 'utf8'))
}

if (buttonSources.size !== presetNames.length) {
  failures.push('each preset must render a distinct official button style')
}

const components = JSON.parse(readFileSync(join(root, 'components.json'), 'utf8')) as {
  iconLibrary?: string
}
if (components.iconLibrary !== 'lucide') {
  failures.push('components.json: iconLibrary must be lucide')
}

const appCss = readFileSync(join(root, 'src/index.css'), 'utf8')
const foundationCss = readFileSync(join(root, 'foundation/tokens.css'), 'utf8')
if (!appCss.includes('@fontsource-variable/inter') || !foundationCss.includes("'Inter Variable'")) {
  failures.push('src/index.css and foundation/tokens.css: font must be Inter Variable')
}

type FunctionModules = Record<PresetName, { read: () => string }>
const functionModules = Object.fromEntries(
  presetNames.map((preset) => [preset, { read: () => preset }]),
) as FunctionModules
const proxy = createPresetProxy(functionModules)
for (const preset of presetNames) {
  setActivePreset(preset)
  if (proxy.read() !== preset) {
    failures.push(`preset proxy did not switch function export to ${preset}`)
  }
}

type ObjectModules = Record<PresetName, { toast: { add: (value: string) => string } }>
const objectModules = Object.fromEntries(
  presetNames.map((preset) => [
    preset,
    { toast: { add: (value: string) => `${preset}:${value}` } },
  ]),
) as ObjectModules
const objectProxy = createPresetProxy(objectModules)
for (const preset of presetNames) {
  setActivePreset(preset)
  if (objectProxy.toast.add('value') !== `${preset}:value`) {
    failures.push(`preset proxy did not switch object export to ${preset}`)
  }
}

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exit(1)
}

console.log('UI preset checks passed.')
