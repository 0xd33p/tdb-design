import { IssueFilterMenu } from "@/registry/components/issue-filter-menu/issue-filter-menu"
import { DisplayOptionsMenu } from "@/registry/components/display-options-menu/display-options-menu"
import { IssueBoard } from "@/registry/components/issue-list/issue-board"
import {
  IssueList,
  type IssueListItem,
} from "@/registry/components/issue-list/issue-list"
import type { IssueListLayout } from "@/registry/components/issue-list/types"
import { SearchInput } from "@/registry/components/search-input/search-input"
import type { Issues01Data } from "./schema"

type IssueListPageProps = {
  issues: IssueListItem[]
  visibleIssues: IssueListItem[]
  visibleStatuses: Issues01Data["issueList"]["statuses"]
  issueList: Issues01Data["issueList"]
  defaultCollapsedStatuses?: string[]
  statusFilter: string | null
  assigneeFilter: string | null
  departmentFilter: string | null
  searchQuery: string
  searchKey: number
  listLayout: IssueListLayout
  onStatusFilterChange: (value: string | null) => void
  onAssigneeFilterChange: (value: string | null) => void
  onDepartmentFilterChange: (value: string | null) => void
  onSearchQueryChange: (value: string) => void
  onClearFilters: () => void
  onListLayoutChange: (value: IssueListLayout) => void
  onIssuesChange: (issues: IssueListItem[]) => void
  onStatusChange?: (issue: IssueListItem, status: string) => void
  onIssueOpen: (issue: IssueListItem) => void
  onAddIssue: (status: string) => void
  onSelectionChange?: (selectedIds: string[]) => void
  onDeleteIssues?: (issues: IssueListItem[]) => void
}

export function IssueListPage({
  issues,
  visibleIssues,
  visibleStatuses,
  issueList,
  defaultCollapsedStatuses,
  statusFilter,
  assigneeFilter,
  departmentFilter,
  searchQuery,
  searchKey,
  listLayout,
  onStatusFilterChange,
  onAssigneeFilterChange,
  onDepartmentFilterChange,
  onSearchQueryChange,
  onClearFilters,
  onListLayoutChange,
  onIssuesChange,
  onStatusChange,
  onIssueOpen,
  onAddIssue,
  onSelectionChange,
  onDeleteIssues,
}: IssueListPageProps) {
  const collapsedStatuses =
    statusFilter === null
      ? defaultCollapsedStatuses
      : defaultCollapsedStatuses?.filter((status) => status !== statusFilter)

  return (
    <div className="@container/main flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <SearchInput
            key={searchKey}
            aria-label="Search issues"
            placeholder="Search issues..."
            variant="inline"
            className="w-40 sm:w-56"
            onValueChange={onSearchQueryChange}
          />
        </div>
        <div className="flex items-center gap-1">
          <IssueFilterMenu
            statuses={issueList.statuses}
            departments={issueList.departments}
            people={issueList.people}
            issues={issues}
            statusFilter={statusFilter}
            assigneeFilter={assigneeFilter}
            departmentFilter={departmentFilter}
            hasActiveFilters={
              statusFilter !== null ||
              assigneeFilter !== null ||
              departmentFilter !== null ||
              searchQuery.trim() !== ""
            }
            onStatusFilterChange={onStatusFilterChange}
            onAssigneeFilterChange={onAssigneeFilterChange}
            onDepartmentFilterChange={onDepartmentFilterChange}
            onClearFilters={onClearFilters}
          />
          <DisplayOptionsMenu
            value={listLayout}
            onValueChange={onListLayoutChange}
          />
        </div>
      </div>
      {listLayout === "board" ? (
        <IssueBoard
          key={`${statusFilter ?? "all"}:${assigneeFilter ?? "all"}:${departmentFilter ?? "all"}:${searchQuery}`}
          issues={visibleIssues}
          statuses={visibleStatuses}
          priorities={issueList.priorities}
          labelOptions={issueList.labelOptions}
          people={issueList.people}
          onIssuesChange={onIssuesChange}
          onStatusChange={onStatusChange}
          onIssueOpen={onIssueOpen}
          onAddIssue={onAddIssue}
        />
      ) : (
        <IssueList
          key={`${statusFilter ?? "all"}:${assigneeFilter ?? "all"}:${departmentFilter ?? "all"}:${searchQuery}`}
          issues={visibleIssues}
          statuses={visibleStatuses}
          defaultCollapsedStatuses={collapsedStatuses}
          priorities={issueList.priorities}
          labelOptions={issueList.labelOptions}
          people={issueList.people}
          onIssuesChange={onIssuesChange}
          onStatusChange={onStatusChange}
          onIssueOpen={onIssueOpen}
          onAddIssue={onAddIssue}
          onSelectionChange={onSelectionChange}
          onDeleteIssues={onDeleteIssues}
        />
      )}
    </div>
  )
}
