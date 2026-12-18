export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'

export type OperationRequirement = {
  operationId: string
  method: HttpMethod
  path: string
  responseSchema?: string
}
