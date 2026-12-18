import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { OpenApiDocument } from './types'
import { validateValue } from './validate'

export type SampleDefinition = {
  file: string
  schema: string
  complete?: boolean
}

export function loadAndValidateSample(
  root: string,
  snapshot: OpenApiDocument,
  definition: SampleDefinition,
): { failures: string[]; data?: unknown } {
  const filePath = join(root, 'contracts/samples', definition.file)
  let data: unknown
  try {
    data = JSON.parse(readFileSync(filePath, 'utf8'))
  } catch {
    return {
      failures: [`Could not load sample at contracts/samples/${definition.file}`],
    }
  }
  const schemaMap = snapshot.components?.schemas ?? {}
  const schema = schemaMap[definition.schema]
  if (!schema) {
    return { failures: [`Missing schema ${definition.schema} for sample`] }
  }
  const failures: string[] = []
  validateValue(data, schema, definition.schema, {
    schemas: schemaMap,
    complete: definition.complete ?? true,
    failures,
  })
  return { failures, data }
}
