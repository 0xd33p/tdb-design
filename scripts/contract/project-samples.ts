import { loadSamples, type SampleDefinition } from './samples'
import type { OpenApiDocument } from './types'

const projectSamples: SampleDefinition[] = [
  { file: 'project-list.json', schema: 'ProjectsPublic' },
  { file: 'project-detail.json', schema: 'ProjectPublic' },
  { file: 'project-members.json', schema: 'MembersPublic' },
  { file: 'project-expenses.json', schema: 'ExpensesPublic' },
  { file: 'project-risks.json', schema: 'RisksPublic' },
]

type ProjectRecord = Record<string, unknown>

function isRecord(value: unknown): value is ProjectRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function dataRecords(value: unknown): ProjectRecord[] {
  if (!isRecord(value) || !Array.isArray(value.data)) {
    return []
  }
  return value.data.filter(isRecord)
}

function checkProjectList(value: unknown): string[] {
  const failures: string[] = []
  const items = dataRecords(value)
  if (items.length < 2) {
    failures.push('Project samples: project-list.json must include at least two projects')
  }
  if (new Set(items.map((project) => project.status)).size < 2) {
    failures.push('Project samples: project-list.json must show at least two statuses')
  }
  return failures
}

function checkProjectDetail(detail: ProjectRecord | undefined): string[] {
  const failures: string[] = []
  if (!detail) {
    return failures
  }
  for (const field of ['key', 'owner_id', 'lead_id']) {
    if (!detail[field]) {
      failures.push(`Project samples: project-detail.json must include ${field}`)
    }
  }
  for (const field of [
    'labels',
    'dependencies',
    'milestones',
    'issues',
    'events',
    'comments',
    'members',
  ]) {
    if (!Array.isArray(detail[field]) || detail[field].length === 0) {
      failures.push(`Project samples: project-detail.json must include ${field}`)
    }
  }
  if (detail.budget === null || detail.budget === undefined) {
    failures.push('Project samples: project-detail.json must include budget')
  }
  if (typeof detail.budget_spent !== 'number' || detail.budget_spent <= 0) {
    failures.push('Project samples: project-detail.json must include budget_spent')
  }
  const can = isRecord(detail.can) ? detail.can : undefined
  if (typeof can?.update !== 'boolean' || typeof can?.delete !== 'boolean') {
    failures.push('Project samples: project-detail.json must include can permissions')
  }
  const issues = Array.isArray(detail.issues)
    ? detail.issues.filter(isRecord)
    : []
  if (!issues.some((issue) => issue.status === 'canceled')) {
    failures.push('Project samples: project-detail.json issues must include canceled')
  }
  const active = issues.filter((issue) => issue.status !== 'canceled')
  const done = active.filter((issue) => issue.status === 'done').length
  const progress = active.length === 0 ? 0 : Math.round((done / active.length) * 100)
  if (detail.task_count !== active.length) {
    failures.push('Project samples: task_count must exclude canceled tasks')
  }
  if (detail.done_task_count !== done) {
    failures.push('Project samples: done_task_count must exclude canceled tasks')
  }
  if (detail.progress !== progress) {
    failures.push('Project samples: progress must exclude canceled tasks')
  }
  return failures
}

function checkProjectMembers(
  value: unknown,
  detail: ProjectRecord | undefined,
): string[] {
  const failures: string[] = []
  const members = dataRecords(value)
  if (members.length === 0) {
    failures.push('Project samples: project-members.json must include members')
    return failures
  }
  if (!members.some((member) => member.is_owner === true)) {
    failures.push('Project samples: project-members.json must include the owner')
  }
  if (!members.some((member) => member.is_owner === false)) {
    failures.push('Project samples: project-members.json must include a member')
  }
  if (
    detail &&
    !members.some(
      (member) => member.is_owner === true && member.user_id === detail.owner_id,
    )
  ) {
    failures.push('Project samples: project owner must match project-members.json')
  }
  return failures
}

function checkProjectExpenses(
  value: unknown,
  detail: ProjectRecord | undefined,
): string[] {
  const failures: string[] = []
  const expenses = dataRecords(value)
  if (expenses.length === 0) {
    failures.push('Project samples: project-expenses.json must include expenses')
    return failures
  }
  if (detail && typeof detail.budget_spent === 'number') {
    const total = expenses.reduce(
      (sum, expense) =>
        sum + (typeof expense.amount === 'number' ? expense.amount : 0),
      0,
    )
    if (detail.budget_spent !== total) {
      failures.push(
        'Project samples: budget_spent must equal the sum of expense amounts',
      )
    }
  }
  return failures
}

function checkProjectRisks(value: unknown): string[] {
  const failures: string[] = []
  const risks = dataRecords(value)
  if (risks.length === 0) {
    failures.push('Project samples: project-risks.json must include risks')
    return failures
  }
  for (const status of ['open', 'mitigated', 'closed']) {
    if (!risks.some((risk) => risk.status === status)) {
      failures.push(`Project samples: project-risks.json must include status ${status}`)
    }
  }
  return failures
}

export function checkProjectSamples(
  snapshot: OpenApiDocument,
  root: string,
): { failures: string[]; sampleCount: number } {
  const { failures, loaded, sampleCount } = loadSamples(
    root,
    snapshot,
    projectSamples,
  )
  const detail = loaded['project-detail.json']
  const detailRecord = isRecord(detail) ? detail : undefined
  failures.push(
    ...checkProjectList(loaded['project-list.json']),
    ...checkProjectDetail(detailRecord),
    ...checkProjectMembers(loaded['project-members.json'], detailRecord),
    ...checkProjectExpenses(loaded['project-expenses.json'], detailRecord),
    ...checkProjectRisks(loaded['project-risks.json']),
  )
  return { failures, sampleCount }
}
