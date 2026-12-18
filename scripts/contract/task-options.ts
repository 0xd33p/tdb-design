import type { OpenApiDocument } from './types'
import { checkOptionsContract } from './options'

export function checkTaskOptions(
  snapshot: OpenApiDocument,
  root: string,
): string[] {
  return checkOptionsContract(snapshot, root, {
    label: 'Task options',
    file: 'contracts/options/task.json',
    groups: [
      { key: 'statuses', schema: 'TaskStatus' },
      { key: 'priorities', schema: 'TaskPriority' },
      { key: 'assigneeKinds', schema: 'PersonKind' },
      { key: 'labelColors', schema: 'LabelCreate', property: 'color' },
    ],
    sources: ['labels', 'projects', 'milestones'],
  })
}
