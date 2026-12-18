import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  requiredOperations,
  requiredSchemaProperties,
  requiredSchemas,
} from './contract'

type OpenApiResponse = {
  content?: Record<string, { schema?: { $ref?: unknown } }>
}

type OpenApiOperation = {
  operationId?: unknown
  responses?: Record<string, OpenApiResponse>
}

type OpenApiSchema = {
  properties?: Record<string, unknown>
}

type OpenApiDocument = {
  openapi?: unknown
  paths?: Record<
    string,
    Record<string, OpenApiOperation | undefined> | undefined
  >
  components?: {
    schemas?: Record<string, OpenApiSchema | undefined>
  }
}

function loadSnapshot(snapshotPath: string): OpenApiDocument {
  try {
    return JSON.parse(readFileSync(snapshotPath, 'utf8')) as OpenApiDocument
  } catch {
    console.error(`Could not load OpenAPI snapshot at ${snapshotPath}`)
    process.exit(1)
  }
}

const snapshotPath = join(process.cwd(), 'contracts/openapi.json')
const snapshot = loadSnapshot(snapshotPath)
const failures: string[] = []

if (typeof snapshot.openapi !== 'string' || !snapshot.openapi.startsWith('3.')) {
  failures.push('snapshot must declare OpenAPI 3.x')
}

const paths = snapshot.paths ?? {}
for (const [group, operations] of Object.entries(requiredOperations)) {
  for (const requirement of operations) {
    const operation = paths[requirement.path]?.[requirement.method.toLowerCase()]
    if (!operation) {
      failures.push(
        `${group}: missing ${requirement.method} ${requirement.path} (${requirement.operationId})`,
      )
      continue
    }
    if (operation.operationId !== requirement.operationId) {
      failures.push(
        `${group}: ${requirement.method} ${requirement.path} must use operationId ${requirement.operationId}`,
      )
    }
    if (requirement.responseSchema) {
      const expectedRef = `#/components/schemas/${requirement.responseSchema}`
      const responseRef =
        operation.responses?.['200']?.content?.['application/json']?.schema?.$ref
      if (responseRef !== expectedRef) {
        failures.push(
          `${group}: ${requirement.method} ${requirement.path} must return ${requirement.responseSchema}`,
        )
      }
    }
  }
}

const schemas = snapshot.components?.schemas ?? {}
for (const [group, schemaNames] of Object.entries(requiredSchemas)) {
  for (const schemaName of schemaNames) {
    const schema = schemas[schemaName]
    if (!schema) {
      failures.push(`${group}: missing schema ${schemaName}`)
      continue
    }
    const properties = schema.properties ?? {}
    for (const property of requiredSchemaProperties[schemaName] ?? []) {
      if (!(property in properties)) {
        failures.push(`${group}: schema ${schemaName} is missing property ${property}`)
      }
    }
  }
}

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exit(1)
}

const operationCount = Object.values(requiredOperations).flat().length
const schemaCount = Object.values(requiredSchemas).flat().length
console.log(
  `Contract check passed: ${operationCount} operations and ${schemaCount} schemas verified.`,
)
