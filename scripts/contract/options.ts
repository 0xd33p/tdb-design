import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { checkOperation } from './operations'
import type { OpenApiDocument, OperationRequirement } from './types'

export type OptionItem = {
  value: string
  label: string
}

export type OptionSource = Required<OperationRequirement> & {
  itemSchema: string
}

export type OptionGroupSpec = {
  key: string
  schema: string
  property?: string
}

export type OptionsContractSpec = {
  label: string
  file: string
  groups: OptionGroupSpec[]
  sources?: string[]
}

const httpMethods = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])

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

function readOptions(
  root: string,
  spec: OptionsContractSpec,
): { data?: Record<string, unknown>; failures: string[] } {
  const failures: string[] = []
  let raw: unknown
  try {
    raw = JSON.parse(readFileSync(join(root, spec.file), 'utf8'))
  } catch {
    return { failures: [`Could not load ${spec.label} options at ${spec.file}`] }
  }
  if (typeof raw !== 'object' || raw === null) {
    return { failures: [`${spec.file} must be an object`] }
  }
  const data = raw as Record<string, unknown>
  for (const group of spec.groups) {
    const items = data[group.key]
    if (!Array.isArray(items) || items.length === 0) {
      failures.push(`${spec.label}: ${group.key} must be a non-empty list`)
      continue
    }
    for (const item of items) {
      if (!isOptionItem(item)) {
        failures.push(
          `${spec.label}: ${group.key} entries need a non-empty value and label`,
        )
      }
    }
  }
  if (spec.sources && spec.sources.length > 0) {
    const sources = data.sources
    if (typeof sources !== 'object' || sources === null) {
      failures.push(`${spec.label}: sources must be an object`)
    } else {
      for (const key of spec.sources) {
        const source = (sources as Record<string, unknown>)[key]
        if (!isOptionSource(source)) {
          failures.push(`${spec.label}: sources.${key} is incomplete`)
        }
      }
    }
  }
  if (failures.length > 0) {
    return { failures }
  }
  return { data, failures }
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
  label: string,
  groupName: string,
  options: OptionItem[],
  expected: string[] | undefined,
  failures: string[],
) {
  if (!expected) {
    failures.push(`${label}: could not read ${groupName} enum from snapshot`)
    return
  }
  const values = options.map((option) => option.value)
  const duplicates = values.filter((value, index) => values.indexOf(value) !== index)
  if (duplicates.length > 0) {
    failures.push(`${label}: ${groupName} has duplicate values ${duplicates.join(', ')}`)
  }
  const missing = expected.filter((value) => !values.includes(value))
  const extra = values.filter((value) => !expected.includes(value))
  if (missing.length > 0) {
    failures.push(`${label}: ${groupName} is missing ${missing.join(', ')}`)
  }
  if (extra.length > 0) {
    failures.push(`${label}: ${groupName} has unknown values ${extra.join(', ')}`)
  }
}

function checkSource(
  label: string,
  name: string,
  source: OptionSource,
  snapshot: OpenApiDocument,
  failures: string[],
) {
  failures.push(...checkOperation(snapshot, `${label}: source ${name}`, source))
  if (!snapshot.components?.schemas?.[source.itemSchema]) {
    failures.push(`${label}: source ${name} is missing schema ${source.itemSchema}`)
  }
}

export function checkOptionsContract(
  snapshot: OpenApiDocument,
  root: string,
  spec: OptionsContractSpec,
): string[] {
  const { data, failures } = readOptions(root, spec)
  if (!data) {
    return failures
  }
  for (const group of spec.groups) {
    checkOptionGroup(
      spec.label,
      group.key,
      data[group.key] as OptionItem[],
      schemaEnum(snapshot, group.schema, group.property),
      failures,
    )
  }
  for (const key of spec.sources ?? []) {
    const sources = data.sources as Record<string, OptionSource>
    checkSource(spec.label, key, sources[key], snapshot, failures)
  }
  return failures
}
