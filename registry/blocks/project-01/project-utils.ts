import type { IssueDraft } from "@/registry/blocks/create-issue-dialog/types"
import { formatDueDate } from "@/registry/components/issue-metadata/dates"
import type { ProjectIssue } from "./schema"

function issueKeyPrefix(issues: ProjectIssue[]) {
  const prefix = issues[0]?.key.split("-")[0]
  return prefix || "DIN"
}

function issueKeyNumber(key: string) {
  const match = /-(\d+)$/.exec(key)
  return match ? Number(match[1]) : 0
}

export function projectProgress(issues: ProjectIssue[] = []) {
  const active = issues.filter((issue) => issue.status !== "canceled")
  const total = active.length
  const completed = active.filter((issue) => issue.status === "done").length
  return {
    total,
    completed,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  }
}

export function milestoneProgress(
  issues: ProjectIssue[] = [],
  milestoneId: string,
) {
  return projectProgress(
    issues.filter((issue) => issue.milestone === milestoneId),
  )
}

export function nextIssueKey(issues: ProjectIssue[]) {
  const prefix = issueKeyPrefix(issues)
  const highest = issues.reduce(
    (current, issue) => Math.max(current, issueKeyNumber(issue.key)),
    0,
  )
  return `${prefix}-${String(highest + 1).padStart(3, "0")}`
}

export function projectIssueFromDraft(
  issues: ProjectIssue[],
  draft: IssueDraft,
): ProjectIssue {
  const key = nextIssueKey(issues)
  return {
    id: key,
    key,
    title: draft.title,
    status: draft.status,
    priority: draft.priority,
    assignee: draft.assignee,
    labels: draft.labels,
    dueDate: draft.dueDate ? formatDueDate(draft.dueDate) : null,
    milestone: null,
  }
}

export function nextMilestoneId(name: string, milestones: { id: string }[]) {
  const base =
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "milestone"
  let id = base
  let suffix = 2
  while (milestones.some((milestone) => milestone.id === id)) {
    id = `${base}-${suffix}`
    suffix += 1
  }
  return id
}

export function nextProjectId(name: string, projects: { id: string }[]) {
  const base =
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "project"
  let id = base
  let suffix = 2
  while (projects.some((project) => project.id === id)) {
    id = `${base}-${suffix}`
    suffix += 1
  }
  return id
}

export function parseProjectDate(value?: string | null) {
  if (!value) {
    return null
  }
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

export function formatProjectDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
  }).format(date)
}

export function formatTargetDate(value?: string | null) {
  const date = parseProjectDate(value)
  return date ? formatProjectDate(date) : null
}

export function toDateValue(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}
