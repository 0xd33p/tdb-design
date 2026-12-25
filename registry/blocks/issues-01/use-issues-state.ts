import { useState } from "react"

import type { IssueDraft } from "@/registry/blocks/create-issue-dialog/types"
import type { IssueListItem } from "@/registry/components/issue-list/issue-list"
import type { IssueListLayout } from "@/registry/components/issue-list/types"
import type { IssuePerson } from "@/registry/components/issue-metadata/types"
import { issueDraftToListItem } from "./create-issue"
import {
  createEmptyIssueDetail,
  createIssueDetailFromDraft,
  initialIssueDetails,
  type IssueDetailState,
} from "./detail-state"
import type { Issues01Data } from "./schema"

export type Issues01View = "list" | "detail"

const sameValue = (left: unknown, right: unknown) =>
  Array.isArray(left) || Array.isArray(right)
    ? JSON.stringify(left ?? null) === JSON.stringify(right ?? null)
    : (left ?? null) === (right ?? null)

export function mergeSyncedIssues(
  previous: IssueListItem[],
  server: IssueListItem[],
  local: IssueListItem[],
): IssueListItem[] {
  const previousById = new Map(previous.map((issue) => [issue.id, issue]))
  const localById = new Map(local.map((issue) => [issue.id, issue]))
  return server.map((next) => {
    const before = previousById.get(next.id)
    const current = localById.get(next.id)
    if (!before || !current) return next
    const field = <K extends keyof IssueListItem>(key: K) =>
      sameValue(before[key], next[key]) ? current[key] : next[key]
    return {
      ...next,
      title: field("title"),
      status: field("status"),
      priority: field("priority"),
      assignee: field("assignee"),
      department: field("department"),
      labels: field("labels"),
      dueDate: field("dueDate"),
    }
  })
}

type UseIssuesStateOptions = {
  data: Issues01Data
  defaultView?: Issues01View
  defaultIssueId?: string
  onIssuesChange?: (issues: IssueListItem[]) => void
  onStatusChange?: (issue: IssueListItem, status: string) => void
  onSelectionChange?: (selectedIds: string[]) => void
  onIssueOpen?: (issue: IssueListItem) => void
}

export function useIssuesState({
  data,
  defaultView,
  defaultIssueId,
  onIssuesChange,
  onStatusChange,
  onSelectionChange,
  onIssueOpen,
}: UseIssuesStateOptions) {
  const { issueList } = data
  const currentUser: IssuePerson = issueList.people.find(
    (person) => person.name === data.user.name,
  ) ?? {
    id: "current-user",
    name: data.user.name,
    avatarUrl: data.user.avatar,
  }
  const [syncedData, setSyncedData] = useState(data)
  const [issues, setIssues] = useState<IssueListItem[]>(issueList.issues)
  const [details, setDetails] = useState<Record<string, IssueDetailState>>(() =>
    initialIssueDetails(data, currentUser.id),
  )
  if (syncedData !== data) {
    setSyncedData(data)
    setIssues(
      mergeSyncedIssues(
        syncedData.issueList.issues,
        data.issueList.issues,
        issues,
      ),
    )
  }
  const [view, setView] = useState<Issues01View>(
    defaultView ?? (defaultIssueId ? "detail" : "list"),
  )
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(
    defaultIssueId ?? issueList.issues[0]?.id ?? null,
  )
  const [createStatus, setCreateStatus] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<string | null>(null)
  const [assigneeFilter, setAssigneeFilter] = useState<string | null>(null)
  const [departmentFilter, setDepartmentFilter] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchKey, setSearchKey] = useState(0)
  const [listLayout, setListLayout] = useState<IssueListLayout>("list")

  const selectedIssue =
    issues.find((issue) => issue.id === selectedIssueId) ?? null
  const showingDetail = view === "detail" && selectedIssue !== null
  const selectedDetail =
    selectedIssue !== null
      ? (details[selectedIssue.id] ?? createEmptyIssueDetail(currentUser.id))
      : null
  const normalizedSearch = searchQuery.trim().toLowerCase()
  const visibleIssues = issues.filter(
    (issue) =>
      (statusFilter === null || issue.status === statusFilter) &&
      (assigneeFilter === null || issue.assignee === assigneeFilter) &&
      (departmentFilter === null || issue.department === departmentFilter) &&
      (normalizedSearch === "" ||
        issue.title.toLowerCase().includes(normalizedSearch) ||
        issue.key.toLowerCase().includes(normalizedSearch)),
  )
  const visibleStatuses =
    statusFilter === null
      ? issueList.statuses
      : issueList.statuses.filter((status) => status.value === statusFilter)

  function handleStatusFilterChange(value: string | null) {
    setStatusFilter(value)
    onSelectionChange?.([])
  }

  function handleAssigneeFilterChange(value: string | null) {
    setAssigneeFilter(value)
    onSelectionChange?.([])
  }

  function handleDepartmentFilterChange(value: string | null) {
    setDepartmentFilter(value)
    onSelectionChange?.([])
  }

  function handleSearchQueryChange(value: string) {
    setSearchQuery(value)
    onSelectionChange?.([])
  }

  function handleClearFilters() {
    setStatusFilter(null)
    setAssigneeFilter(null)
    setDepartmentFilter(null)
    setSearchQuery("")
    setSearchKey((current) => current + 1)
    onSelectionChange?.([])
  }

  function handleListLayoutChange(value: IssueListLayout) {
    setListLayout(value)
    onSelectionChange?.([])
  }

  function handleIssuesChange(nextVisibleIssues: IssueListItem[]) {
    if (
      statusFilter === null &&
      assigneeFilter === null &&
      departmentFilter === null &&
      normalizedSearch === ""
    ) {
      setIssues(nextVisibleIssues)
      onIssuesChange?.(nextVisibleIssues)
      return
    }
    const visibleIds = new Set(visibleIssues.map((issue) => issue.id))
    const nextById = new Map(
      nextVisibleIssues.map((issue) => [issue.id, issue]),
    )
    const merged = issues
      .filter((issue) => !visibleIds.has(issue.id) || nextById.has(issue.id))
      .map((issue) => nextById.get(issue.id) ?? issue)
    setIssues(merged)
    onIssuesChange?.(merged)
  }

  function handleCreateIssue(draft: IssueDraft) {
    const issue = issueDraftToListItem(issues, draft)
    const nextIssues = [...issues, issue]
    setIssues(nextIssues)
    setDetails((current) => ({
      ...current,
      [issue.id]: createIssueDetailFromDraft(draft, currentUser.id),
    }))
    onIssuesChange?.(nextIssues)
  }

  function openIssue(issue: IssueListItem) {
    setSelectedIssueId(issue.id)
    setView("detail")
    onIssueOpen?.(issue)
  }

  function updateIssue(issueId: string, patch: Partial<IssueListItem>) {
    const nextIssues = issues.map((issue) =>
      issue.id === issueId ? { ...issue, ...patch } : issue,
    )
    setIssues(nextIssues)
    onIssuesChange?.(nextIssues)
  }

  function updateDetail(issueId: string, patch: Partial<IssueDetailState>) {
    setDetails((current) => ({
      ...current,
      [issueId]: {
        ...(current[issueId] ?? createEmptyIssueDetail(currentUser.id)),
        ...patch,
      },
    }))
  }

  return {
    issues,
    currentUser,
    view,
    setView,
    selectedIssue,
    selectedDetail,
    showingDetail,
    createStatus,
    setCreateStatus,
    statusFilter,
    assigneeFilter,
    departmentFilter,
    searchQuery,
    searchKey,
    listLayout,
    visibleIssues,
    visibleStatuses,
    handleStatusFilterChange,
    handleAssigneeFilterChange,
    handleDepartmentFilterChange,
    handleSearchQueryChange,
    handleClearFilters,
    handleListLayoutChange,
    handleIssuesChange,
    handleCreateIssue,
    openIssue,
    updateIssue,
    updateDetail,
    onStatusChange,
  }
}
