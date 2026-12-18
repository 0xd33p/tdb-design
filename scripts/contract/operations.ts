import type { OpenApiDocument, OperationRequirement } from './types'

export function checkOperation(
  snapshot: OpenApiDocument,
  group: string,
  requirement: OperationRequirement,
): string[] {
  const failures: string[] = []
  const operation = snapshot.paths?.[requirement.path]?.[requirement.method.toLowerCase()]
  if (!operation) {
    failures.push(
      `${group}: missing ${requirement.method} ${requirement.path} (${requirement.operationId})`,
    )
    return failures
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
  return failures
}
