import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { checkOperation } from './operations'
import type { OpenApiDocument, OperationRequirement } from './types'

type OptionItem = {
  value: string
  label: string
}

type OptionSource = Required<OperationRequirement> & {
  itemSchema: string
}

const httpMethods = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])

type TaskOptions = {
  statuses: OptionItem[]
  priorities: OptionItem[]
  assigneeKinds: OptionItem[]
  labelColors: OptionItem[]
  sources: Record<'labels' | 'projects' | 'milestones', OptionSource>
}

function isOptionItem(value: unknown): value is OptionItem {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const item = value as Record<string, unknown>
  return (
    typeof item.value === 'string' &&
    item.value.length > 0 &&
    typeof item.label === 'string' &&
    item.label.length > 0
  )
}

function isOptionSource(value: unknown): value is OptionSource {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const source = value as Record<string, unknown>
  return (
    typeof source.operationId === 'string' &&
    typeof source.method === 'string' &&
    httpMethods.has(source.method) &&
    typeof source.path === 'string' &&
    typeof source.responseSchema === 'string' &&
    typeof source.itemSchema === 'string'
  )
}

function readTaskOptions(root: string): { options?: TaskOptions; failures: string[] } {
  const failures: string[] = []
  let raw: unknown
  try {
    raw = JSON.parse(
      readFileSync(join(root, 'contracts/options/task.json'), 'utf8'),
    )
  } catch {
    return { failures: ['Could not load Task options at contracts/options/task.json'] }
  }
  if (typeof raw !== 'object' || raw === null) {
    return { failures: ['contracts/options/task.json must be an object'] }
  }
  const record = raw as Record<string, unknown>
  for (const group of ['statuses', 'priorities', 'assigneeKinds', 'labelColors']) {
    const items = record[group]
    if (!Array.isArray(items) || items.length === 0) {
      failures.push(`Task options: ${group} must be a non-empty list`)
      continue
    }
    for (const item of items) {
      if (!isOptionItem(item)) {
        failures.push(`Task options: ${group} entries need a non-empty value and label`)
      }
    }
  }
  const sources = record.sources
  if (typeof sources !== 'object' || sources === null) {
    failures.push('Task options: sources must be an object')
  } else {
    for (const group of ['labels', 'projects', 'milestones']) {
      const source = (sources as Record<string, unknown>)[group]
      if (!isOptionSource(source)) {
        failures.push(`Task options: sources.${group} is incomplete`)
      }
    }
  }
  if (failures.length > 0) {
    return { failures }
  }
  return { options: raw as TaskOptions, failures }
}

function schemaEnum(
  snapshot: OpenApiDocument,
  schemaName: string,
  property?: string,
): string[] | undefined {
  const schema = snapshot.components?.schemas?.[schemaName]
  const target = property ? schema?.properties?.[property] : schema
  if (!target) {
    return undefined
  }
  const values = target.enum
  if (!Array.isArray(values)) {
    return undefined
  }
  return values.filter((value): value is string => typeof value === 'string')
}

function checkOptionGroup(
  groupName: string,
  options: OptionItem[],
  expected: string[] | undefined,
  failures: string[],
) {
  if (!expected) {
    failures.push(`Task options: could not read ${groupName} enum from snapshot`)
    return
  }
  const values = options.map((option) => option.value)
  const duplicates = values.filter((value, index) => values.indexOf(value) !== index)
  if (duplicates.length > 0) {
    failures.push(`Task options: ${groupName} has duplicate values ${duplicates.join(', ')}`)
  }
  const missing = expected.filter((value) => !values.includes(value))
  const extra = values.filter((value) => !expected.includes(value))
  if (missing.length > 0) {
    failures.push(`Task options: ${groupName} is missing ${missing.join(', ')}`)
  }
  if (extra.length > 0) {
    failures.push(`Task options: ${groupName} has unknown values ${extra.join(', ')}`)
  }
}

function checkSource(
  name: string,
  source: OptionSource,
  snapshot: OpenApiDocument,
  failures: string[],
) {
  failures.push(...checkOperation(snapshot, `Task options: source ${name}`, source))
  if (!snapshot.components?.schemas?.[source.itemSchema]) {
    failures.push(`Task options: source ${name} is missing schema ${source.itemSchema}`)
  }
}

export function checkTaskOptions(
  snapshot: OpenApiDocument,
  root: string,
): string[] {
  const { options, failures } = readTaskOptions(root)
  if (!options) {
    return failures
  }
  checkOptionGroup('statuses', options.statuses, schemaEnum(snapshot, 'TaskStatus'), failures)
  checkOptionGroup(
    'priorities',
    options.priorities,
    schemaEnum(snapshot, 'TaskPriority'),
    failures,
  )
  checkOptionGroup(
    'assigneeKinds',
    options.assigneeKinds,
    schemaEnum(snapshot, 'PersonKind'),
    failures,
  )
  checkOptionGroup(
    'labelColors',
    options.labelColors,
    schemaEnum(snapshot, 'LabelCreate', 'color'),
    failures,
  )
  for (const [name, source] of Object.entries(options.sources)) {
    checkSource(name, source, snapshot, failures)
  }
  return failures
}
