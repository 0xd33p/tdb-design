import type { OpenApiDocument } from './types'
import { checkOptionsContract } from './options'

export function checkProjectOptions(
  snapshot: OpenApiDocument,
  root: string,
): string[] {
  return checkOptionsContract(snapshot, root, {
    label: 'Project options',
    file: 'contracts/options/project.json',
    groups: [
      { key: 'projectStatuses', schema: 'ProjectStatus' },
      { key: 'priorities', schema: 'ProjectPriority' },
      { key: 'healthValues', schema: 'ProjectHealth' },
      { key: 'dependencyTypes', schema: 'ProjectDependencyType' },
      { key: 'issueStatuses', schema: 'TaskStatus' },
      { key: 'riskLevels', schema: 'RiskLevel' },
      { key: 'riskStatuses', schema: 'RiskStatus' },
    ],
    sources: ['labels', 'people'],
  })
}
