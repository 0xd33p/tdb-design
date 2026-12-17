"use client"

import { useState, type CSSProperties } from "react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { CreateIssueDialog } from "@/registry/blocks/create-issue-dialog/create-issue-dialog"
import type { IssueDraft } from "@/registry/blocks/create-issue-dialog/types"
import { AppSidebar } from "@/registry/components/app-sidebar/app-sidebar"
import { IssueFilterMenu } from "@/registry/components/issue-filter-menu/issue-filter-menu"
import {
  IssueList,
  type IssueListItem,
} from "@/registry/components/issue-list/issue-list"
import { SiteHeader } from "@/registry/components/site-header/site-header"
import { issueDraftToListItem, nextIssueKey } from "./create-issue"
import rawData from "./data.json"
import { resolveIcon, type IconName } from "./icons"
import { issues01DataSchema, type Issues01Data } from "./schema"

const defaultData = issues01DataSchema.parse(rawData)

function withIcon<T extends { icon?: IconName }>(item: T) {
  return { ...item, icon: resolveIcon(item.icon) }
}

export type Issues01Props = {
  data?: Issues01Data
  onIssuesChange?: (issues: IssueListItem[]) => void
  onStatusChange?: (issue: IssueListItem, status: string) => void
  onSelectionChange?: (selectedIds: string[]) => void
  onDeleteIssues?: (issues: IssueListItem[]) => void
}

export function Issues01({
  data = defaultData,
  onIssuesChange,
  onStatusChange,
  onSelectionChange,
  onDeleteIssues,
}: Issues01Props) {
  const { issueList } = data
  const [issues, setIssues] = useState(issueList.issues)
  const [createStatus, setCreateStatus] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<string | null>(null)
  const [assigneeFilter, setAssigneeFilter] = useState<string | null>(null)
  const filterItems = [
    { value: "all", label: "All issues" },
    ...issueList.statuses.map((status) => ({
      value: status.value,
      label: status.label,
    })),
  ]
  const visibleIssues =
    statusFilter === null && assigneeFilter === null
      ? issues
      : issues.filter(
          (issue) =>
            (statusFilter === null || issue.status === statusFilter) &&
            (assigneeFilter === null || issue.assignee === assigneeFilter),
        )
  const visibleStatuses =
    statusFilter === null
      ? issueList.statuses
      : issueList.statuses.filter((status) => status.value === statusFilter)
  const navMain = {
    createAction: data.navMain.createAction
      ? withIcon(data.navMain.createAction)
      : undefined,
    items: data.navMain.items.map((item) => withIcon(item)),
  }
  const navSecondary = {
    items: data.navSecondary.items.map((item) => withIcon(item)),
  }
  const userMenu = data.userMenu.items.map((item) => withIcon(item))

  function handleStatusFilterChange(value: string | null) {
    setStatusFilter(value)
    onSelectionChange?.([])
  }

  function handleAssigneeFilterChange(value: string | null) {
    setAssigneeFilter(value)
    onSelectionChange?.([])
  }

  function handleIssuesChange(nextVisibleIssues: IssueListItem[]) {
    if (statusFilter === null && assigneeFilter === null) {
      setIssues(nextVisibleIssues)
      onIssuesChange?.(nextVisibleIssues)
      return
    }
    const visibleIds = new Set(visibleIssues.map((issue) => issue.id))
    const nextById = new Map(
      nextVisibleIssues.map((issue) => [issue.id, issue]),
    )
    const merged = issues
      .filter(
        (issue) => !visibleIds.has(issue.id) || nextById.has(issue.id),
      )
      .map((issue) => nextById.get(issue.id) ?? issue)
    setIssues(merged)
    onIssuesChange?.(merged)
  }

  function handleCreateIssue(draft: IssueDraft) {
    const issue = issueDraftToListItem(issues, draft)
    const nextIssues = [...issues, issue]
    setIssues(nextIssues)
    onIssuesChange?.(nextIssues)
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as CSSProperties
      }
    >
      <AppSidebar
        variant="inset"
        brand={{
          ...data.brand,
          icon: resolveIcon(data.brand.icon, "size-5!"),
        }}
        navMain={navMain}
        navSecondary={navSecondary}
        user={data.user}
        userMenu={userMenu}
      />
      <SidebarInset>
        <SiteHeader title={data.header.title} />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
            <div className="flex items-center justify-between gap-2">
              <Select
                value={statusFilter ?? "all"}
                onValueChange={(value) => {
                  if (value !== null) {
                    handleStatusFilterChange(value === "all" ? null : value)
                  }
                }}
                items={filterItems}
              >
                <SelectTrigger
                  aria-label="Filter issues by status"
                  className="min-w-32"
                >
                  <SelectValue placeholder="All issues" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {filterItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <IssueFilterMenu
                statuses={issueList.statuses}
                people={issueList.people}
                issues={issues}
                statusFilter={statusFilter}
                assigneeFilter={assigneeFilter}
                onStatusFilterChange={handleStatusFilterChange}
                onAssigneeFilterChange={handleAssigneeFilterChange}
              />
            </div>
            <IssueList
              key={`${statusFilter ?? "all"}:${assigneeFilter ?? "all"}`}
              issues={visibleIssues}
              statuses={visibleStatuses}
              priorities={issueList.priorities}
              labelOptions={issueList.labelOptions}
              people={issueList.people}
              onIssuesChange={handleIssuesChange}
              onStatusChange={onStatusChange}
              onAddIssue={setCreateStatus}
              onSelectionChange={onSelectionChange}
              onDeleteIssues={onDeleteIssues}
            />
          </div>
        </div>
      </SidebarInset>
      {createStatus ? (
        <CreateIssueDialog
          open
          onOpenChange={(open) => {
            if (!open) {
              setCreateStatus(null)
            }
          }}
          statuses={issueList.statuses}
          priorities={issueList.priorities}
          projects={issueList.projects}
          labelOptions={issueList.labelOptions}
          people={issueList.people}
          teamName={data.brand.name}
          issueKey={nextIssueKey(issues)}
          defaultStatus={createStatus}
          onSubmit={handleCreateIssue}
        />
      ) : null}
    </SidebarProvider>
  )
}
