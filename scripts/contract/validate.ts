import { describeValue, matchesType, validateString } from './formats'
import type { OpenApiSchema } from './types'

type SchemaMap = Record<string, OpenApiSchema | undefined>

type ValidationContext = {
  schemas: SchemaMap
  complete: boolean
  failures: string[]
}

const schemaPrefix = '#/components/schemas/'

function resolveRef(ref: string, schemas: SchemaMap): OpenApiSchema | undefined {
  if (!ref.startsWith(schemaPrefix)) {
    return undefined
  }
  return schemas[ref.slice(schemaPrefix.length)]
}

function validateObject(
  value: Record<string, unknown>,
  schema: OpenApiSchema,
  path: string,
  context: ValidationContext,
) {
  const properties = schema.properties ?? {}
  const required = new Set(schema.required ?? [])
  for (const key of required) {
    if (!(key in value)) {
      context.failures.push(`${path}.${key}: missing required property`)
    }
  }
  for (const [key, entry] of Object.entries(value)) {
    const propertySchema = properties[key]
    if (propertySchema) {
      validateValue(entry, propertySchema, `${path}.${key}`, context)
      continue
    }
    if (schema.additionalProperties === true) {
      continue
    }
    if (typeof schema.additionalProperties === 'object') {
      validateValue(entry, schema.additionalProperties, `${path}.${key}`, context)
      continue
    }
    if (Object.keys(properties).length > 0 || schema.additionalProperties === false) {
      context.failures.push(`${path}.${key}: unexpected property`)
    }
  }
  if (context.complete) {
    for (const key of Object.keys(properties)) {
      if (!required.has(key) && !(key in value)) {
        context.failures.push(`${path}.${key}: sample is missing property`)
      }
    }
  }
}

export function validateValue(
  value: unknown,
  schema: OpenApiSchema,
  path: string,
  context: ValidationContext,
) {
  if (schema.$ref) {
    const target = resolveRef(schema.$ref, context.schemas)
    if (!target) {
      context.failures.push(`${path}: unknown schema reference ${schema.$ref}`)
      return
    }
    validateValue(value, target, path, context)
    return
  }
  if (schema.anyOf) {
    const branches = schema.anyOf.map((branch) => {
      const branchErrors: string[] = []
      validateValue(value, branch, path, { ...context, failures: branchErrors })
      return branchErrors
    })
    if (!branches.some((errors) => errors.length === 0)) {
      const firstError = branches.find((errors) => errors.length > 0)?.[0]
      context.failures.push(
        `${path}: does not match any allowed schema${firstError ? ` (${firstError})` : ''}`,
      )
    }
    return
  }
  if (schema.oneOf) {
    const discriminator = schema.discriminator
    if (
      discriminator?.propertyName &&
      discriminator.mapping &&
      typeof value === 'object' &&
      value !== null &&
      !Array.isArray(value)
    ) {
      const selected = (value as Record<string, unknown>)[discriminator.propertyName]
      if (typeof selected === 'string') {
        const ref = discriminator.mapping[selected]
        if (ref) {
          const target = resolveRef(ref, context.schemas)
          if (!target) {
            context.failures.push(`${path}: unknown schema reference ${ref}`)
            return
          }
          validateValue(value, target, path, context)
          return
        }
      }
    }
    const branches = schema.oneOf.map((branch) => {
      const branchErrors: string[] = []
      validateValue(value, branch, path, { ...context, failures: branchErrors })
      return branchErrors
    })
    const passing = branches.filter((errors) => errors.length === 0).length
    if (passing !== 1) {
      context.failures.push(`${path}: must match exactly one allowed schema`)
    }
    return
  }
  if (schema.enum && !schema.enum.includes(value)) {
    context.failures.push(
      `${path}: must be one of ${schema.enum.map(String).join(', ')}, got ${String(value)}`,
    )
    return
  }
  if ('const' in schema && schema.const !== value) {
    context.failures.push(`${path}: must equal ${String(schema.const)}`)
    return
  }
  const types = schema.type
    ? Array.isArray(schema.type)
      ? schema.type
      : [schema.type]
    : []
  if (types.length > 0 && !types.some((type) => matchesType(value, type))) {
    context.failures.push(
      `${path}: must be ${types.join(' or ')}, got ${describeValue(value)}`,
    )
    return
  }
  if (typeof value === 'string') {
    validateString(value, schema, path, context.failures)
  }
  if (typeof value === 'number') {
    if (schema.minimum !== undefined && value < schema.minimum) {
      context.failures.push(`${path}: must be at least ${schema.minimum}`)
    }
    if (schema.maximum !== undefined && value > schema.maximum) {
      context.failures.push(`${path}: must be at most ${schema.maximum}`)
    }
  }
  if (Array.isArray(value) && schema.items) {
    const items = schema.items
    value.forEach((entry, index) =>
      validateValue(entry, items, `${path}[${index}]`, context),
    )
  }
  if (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    (schema.properties || schema.required || schema.additionalProperties !== undefined)
  ) {
    validateObject(value as Record<string, unknown>, schema, path, context)
  }
}
