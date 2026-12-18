import { loadAndValidateSample, type SampleDefinition } from './samples'
import type { OpenApiDocument } from './types'

const taskSamples: SampleDefinition[] = [
  { file: 'task-list.json', schema: 'TasksPublic' },
  { file: 'task-detail.json', schema: 'TaskPublic' },
  { file: 'task-comments.json', schema: 'CommentsPublic' },
  { file: 'task-activity.json', schema: 'ActivityPublic' },
  { file: 'task-attachments.json', schema: 'AttachmentsPublic' },
]

type TaskRecord = Record<string, unknown>

function checkTaskExtras(
  list: TaskRecord | undefined,
  detail: TaskRecord | undefined,
): string[] {
  const failures: string[] = []
  if (!list || !detail) {
    return failures
  }
  const items = Array.isArray(list.data) ? (list.data as TaskRecord[]) : []
  const tasks = [...items, detail]
  const statuses = new Set(tasks.map((task) => task.status))
  const assigneeKinds = new Set(tasks.map((task) => task.assignee_kind))
  for (const status of ['blocked', 'review']) {
    if (!statuses.has(status)) {
      failures.push(
        `Task samples: task-list.json and task-detail.json must include a ${status} task`,
      )
    }
  }
  for (const kind of ['person', 'bot']) {
    if (!assigneeKinds.has(kind)) {
      failures.push(
        `Task samples: task-list.json and task-detail.json must include an assignee_kind ${kind}`,
      )
    }
  }
  if (
    !tasks.some(
      (task) =>
        typeof task.expected_result === 'string' && task.expected_result.length > 0,
    )
  ) {
    failures.push('Task samples: must include a non-empty expected_result')
  }
  if (!tasks.some((task) => Array.isArray(task.labels) && task.labels.length > 0)) {
    failures.push('Task samples: must include labels')
  }
  if (
    !tasks.some(
      (task) => Array.isArray(task.sub_issues) && task.sub_issues.length > 0,
    )
  ) {
    failures.push('Task samples: must include sub_issues')
  }
  if (
    !tasks.some(
      (task) => Array.isArray(task.depends_on_ids) && task.depends_on_ids.length > 0,
    )
  ) {
    failures.push('Task samples: must include depends_on_ids')
  }
  if (!tasks.some((task) => task.department_id !== null)) {
    failures.push('Task samples: must include a department')
  }
  return failures
}

export function checkTaskSamples(
  snapshot: OpenApiDocument,
  root: string,
): { failures: string[]; sampleCount: number } {
  const failures: string[] = []
  const loaded: Record<string, unknown> = {}
  for (const definition of taskSamples) {
    const result = loadAndValidateSample(root, snapshot, definition)
    failures.push(
      ...result.failures.map(
        (failure) => `sample ${definition.file}: ${failure}`,
      ),
    )
    if (result.data !== undefined) {
      loaded[definition.file] = result.data
    }
  }
  failures.push(
    ...checkTaskExtras(
      loaded['task-list.json'] as TaskRecord | undefined,
      loaded['task-detail.json'] as TaskRecord | undefined,
    ),
  )
  return { failures, sampleCount: taskSamples.length }
}
