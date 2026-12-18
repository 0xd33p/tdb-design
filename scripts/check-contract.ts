import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  requiredOperations,
  requiredSchemaProperties,
  requiredSchemas,
} from './contract'
import { checkOperation } from './contract/operations'
import { checkProjectOptions } from './contract/project-options'
import { checkProjectSamples } from './contract/project-samples'
import { checkTaskOptions } from './contract/task-options'
import { checkTaskSamples } from './contract/task-samples'
import type { OpenApiDocument } from './contract/types'

function loadSnapshot(snapshotPath: string): OpenApiDocument {
  try {
    return JSON.parse(readFileSync(snapshotPath, 'utf8')) as OpenApiDocument
  } catch {
    console.error(`Could not load OpenAPI snapshot at ${snapshotPath}`)
    process.exit(1)
  }
}

const root = process.cwd()
const snapshotPath = join(root, 'contracts/openapi.json')
const snapshot = loadSnapshot(snapshotPath)
const failures: string[] = []

if (typeof snapshot.openapi !== 'string' || !snapshot.openapi.startsWith('3.')) {
  failures.push('snapshot must declare OpenAPI 3.x')
}

for (const [group, operations] of Object.entries(requiredOperations)) {
  for (const requirement of operations) {
    failures.push(...checkOperation(snapshot, group, requirement))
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

failures.push(...checkTaskOptions(snapshot, root))
failures.push(...checkProjectOptions(snapshot, root))
const taskSamples = checkTaskSamples(snapshot, root)
const projectSamples = checkProjectSamples(snapshot, root)
failures.push(...taskSamples.failures)
failures.push(...projectSamples.failures)

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exit(1)
}

const operationCount = Object.values(requiredOperations).flat().length
const schemaCount = Object.values(requiredSchemas).flat().length
console.log(
  `Contract check passed: ${operationCount} operations, ${schemaCount} schemas, Task options, ${taskSamples.sampleCount} Task samples, Project options and ${projectSamples.sampleCount} Project samples verified.`,
)
