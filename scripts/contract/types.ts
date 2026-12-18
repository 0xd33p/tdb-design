export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export type OperationRequirement = {
  operationId: string
  method: HttpMethod
  path: string
  responseSchema?: string
}

export type OpenApiSchema = {
  $ref?: string
  type?: string | string[]
  anyOf?: OpenApiSchema[]
  oneOf?: OpenApiSchema[]
  enum?: unknown[]
  const?: unknown
  properties?: Record<string, OpenApiSchema>
  required?: string[]
  additionalProperties?: boolean | OpenApiSchema
  items?: OpenApiSchema
  discriminator?: {
    propertyName?: string
    mapping?: Record<string, string>
  }
  minimum?: number
  maximum?: number
  minLength?: number
  maxLength?: number
  format?: string
}

export type OpenApiOperation = {
  operationId?: unknown
  responses?: Record<
    string,
    {
      content?: Record<string, { schema?: OpenApiSchema }>
    }
  >
}

export type OpenApiDocument = {
  openapi?: unknown
  paths?: Record<
    string,
    Record<string, OpenApiOperation | undefined> | undefined
  >
  components?: {
    schemas?: Record<string, OpenApiSchema | undefined>
  }
}
