import { projectOperations, projectSchemaProperties, projectSchemas } from './project'
import {
  supportingOperations,
  supportingSchemaProperties,
  supportingSchemas,
} from './supporting'
import { taskOperations, taskSchemaProperties, taskSchemas } from './task'

export const requiredOperations = {
  task: taskOperations,
  project: projectOperations,
  supporting: supportingOperations,
}

export const requiredSchemas = {
  task: taskSchemas,
  project: projectSchemas,
  supporting: supportingSchemas,
}

export const requiredSchemaProperties: Record<string, string[]> = {
  ...taskSchemaProperties,
  ...projectSchemaProperties,
  ...supportingSchemaProperties,
}
