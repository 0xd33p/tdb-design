import type { OpenApiSchema } from './types'

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const datePattern = /^\d{4}-\d{2}-\d{2}$/
const timePattern = /^\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/
const dateTimePattern =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/

export function matchesType(value: unknown, type: string): boolean {
  switch (type) {
    case 'null':
      return value === null
    case 'object':
      return typeof value === 'object' && value !== null && !Array.isArray(value)
    case 'array':
      return Array.isArray(value)
    case 'string':
      return typeof value === 'string'
    case 'boolean':
      return typeof value === 'boolean'
    case 'number':
      return typeof value === 'number' && Number.isFinite(value)
    case 'integer':
      return Number.isInteger(value)
    default:
      return true
  }
}

export function describeValue(value: unknown): string {
  if (value === null) {
    return 'null'
  }
  if (Array.isArray(value)) {
    return 'array'
  }
  return typeof value
}

export function validateString(
  value: string,
  schema: OpenApiSchema,
  path: string,
  failures: string[],
) {
  if (schema.minLength !== undefined && value.length < schema.minLength) {
    failures.push(`${path}: must be at least ${schema.minLength} characters`)
  }
  if (schema.maxLength !== undefined && value.length > schema.maxLength) {
    failures.push(`${path}: must be at most ${schema.maxLength} characters`)
  }
  if (schema.format === 'uuid' && !uuidPattern.test(value)) {
    failures.push(`${path}: must be a UUID`)
  }
  if (schema.format === 'date' && !datePattern.test(value)) {
    failures.push(`${path}: must be a YYYY-MM-DD date`)
  }
  if (schema.format === 'time' && !timePattern.test(value)) {
    failures.push(`${path}: must be an HH:MM:SS time`)
  }
  if (schema.format === 'date-time' && !dateTimePattern.test(value)) {
    failures.push(`${path}: must be an ISO date-time with a timezone`)
  }
}
