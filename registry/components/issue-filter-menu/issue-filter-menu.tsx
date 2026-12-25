import { useState } from "react"
import {
  BotIcon,
  Building2Icon,
  ChevronLeftIcon,
  ListFilterIcon,
  UserRoundIcon,
  XIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { normalizeSearchText } from "@/registry/components/issue-metadata/search"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import {
  FilterCategoryList,
  type FilterCategory,
  type FilterCategoryOption,
} from "./filter-category-list"
import { FilterOptionList } from "./filter-option-list"
import { FilterStatusList } from "./filter-status-list"

export type IssueFilterMenuItem = {
  status: string
  assignee?: string | null
  department?: string | null
}

export type IssueFilterMenuProps = {
  statuses: IssueOption[]
  departments?: IssueOption[]
  people: IssuePerson[]
  issues: IssueFilterMenuItem[]
  statusFilter: string | null
  assigneeFilter: string | null
  departmentFilter?: string | null
  hasActiveFilters?: boolean
  onStatusFilterChange: (status: string | null) => void
  onAssigneeFilterChange: (assignee: string | null) => void
  onDepartmentFilterChange?: (department: string | null) => void
  onClearFilters?: () => void
}

export function IssueFilterMenu({
  statuses,
  departments,
  people,
  issues,
  statusFilter,
  assigneeFilter,
  departmentFilter = null,
  hasActiveFilters: hasActiveFiltersProp,
  onStatusFilterChange,
  onAssigneeFilterChange,
  onDepartmentFilterChange,
  onClearFilters,
}: IssueFilterMenuProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<FilterCategory | null>(
    null,
  )
  const normalizedQuery = normalizeSearchText(query)
  const assignees = people.filter((person) => person.kind !== "bot")
  const agents = people.filter((person) => person.kind === "bot")
  const hasActiveFilters =
    hasActiveFiltersProp ??
    (statusFilter !== null ||
      assigneeFilter !== null ||
      departmentFilter !== null)
  const categoryOptions: FilterCategoryOption[] = [
    { value: "status", label: "Status" },
    { value: "assignee", label: "Assignee" },
    { value: "agent", label: "Agent" },
    ...(departments &&
    departments.length > 0 &&
    onDepartmentFilterChange
      ? [{ value: "department" as const, label: "Department" }]
      : []),
  ]
  const categories = categoryOptions.filter((category) =>
    normalizeSearchText(category.label).includes(normalizedQuery),
  )
  const activeCategoryLabel = categoryOptions.find(
    (category) => category.value === activeCategory,
  )?.label

  function countByStatus(value: string) {
    return issues.filter((issue) => issue.status === value).length
  }

  function countByAssignee(value: string) {
    return issues.filter((issue) => issue.assignee === value).length
  }

  function countByDepartment(value: string) {
    return issues.filter((issue) => issue.department === value).length
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (!nextOpen) {
      setQuery("")
      setActiveCategory(null)
    }
  }

  function handleCategoryChange(category: FilterCategory) {
    setActiveCategory(category)
    setQuery("")
  }

  function selectStatus(value: string) {
    onStatusFilterChange(statusFilter === value ? null : value)
    handleOpenChange(false)
  }

  function selectAssignee(value: string) {
    onAssigneeFilterChange(assigneeFilter === value ? null : value)
    handleOpenChange(false)
  }

  function selectDepartment(value: string) {
    onDepartmentFilterChange?.(departmentFilter === value ? null : value)
    handleOpenChange(false)
  }

  function handleClearFilters() {
    if (onClearFilters) {
      onClearFilters()
    } else {
      onStatusFilterChange(null)
      onAssigneeFilterChange(null)
      onDepartmentFilterChange?.(null)
    }
    handleOpenChange(false)
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            aria-label="Filter issues"
            data-active={hasActiveFilters}
            className="max-md:size-9 max-md:px-0 data-[active=true]:bg-muted data-[active=true]:text-foreground"
          />
        }
      >
        <ListFilterIcon />
        <span className="max-md:sr-only">Filter</span>
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={6} aria-label="Issue filters">
        {activeCategory === null ? (
          <>
            <div className="relative">
              <Input
                aria-label="Add filter"
                placeholder="Add filter..."
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="pr-8"
              />
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground">
                F
              </span>
            </div>
            <div className="flex flex-col">
              <FilterCategoryList
                categories={categories}
                onSelect={handleCategoryChange}
              />
            </div>
          </>
        ) : (
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                aria-label="Back to filters"
                onClick={() => setActiveCategory(null)}
              >
                <ChevronLeftIcon />
              </Button>
              <span className="font-medium">{activeCategoryLabel}</span>
            </div>
            {activeCategory === "status" ? (
              <FilterStatusList
                options={statuses.map((status) => ({
                  value: status.value,
                  label: status.label,
                  count: countByStatus(status.value),
                  selected: statusFilter === status.value,
                }))}
                onSelect={selectStatus}
              />
            ) : null}
            {activeCategory === "assignee" ? (
              <FilterOptionList
                ariaLabel="Search people"
                placeholder="Search people..."
                emptyMessage="No people found."
                options={assignees.map((person) => ({
                  value: person.id,
                  label: person.name,
                  icon: <UserRoundIcon className="text-muted-foreground" />,
                  count: countByAssignee(person.id),
                  selected: assigneeFilter === person.id,
                }))}
                onSelect={selectAssignee}
              />
            ) : null}
            {activeCategory === "agent" ? (
              <FilterOptionList
                ariaLabel="Search agents"
                placeholder="Search agents..."
                emptyMessage={
                  agents.length === 0 ? "No agents" : "No agents found."
                }
                options={agents.map((agent) => ({
                  value: agent.id,
                  label: agent.name,
                  icon: <BotIcon className="text-muted-foreground" />,
                  count: countByAssignee(agent.id),
                  selected: assigneeFilter === agent.id,
                }))}
                onSelect={selectAssignee}
              />
            ) : null}
            {activeCategory === "department" ? (
              <FilterOptionList
                ariaLabel="Search departments"
                placeholder="Search departments..."
                emptyMessage="No departments found."
                options={(departments ?? []).map((department) => ({
                  value: department.value,
                  label: department.label,
                  icon: <Building2Icon className="text-muted-foreground" />,
                  count: countByDepartment(department.value),
                  selected: departmentFilter === department.value,
                }))}
                onSelect={selectDepartment}
              />
            ) : null}
          </div>
        )}
        {hasActiveFilters ? (
          <Button
            type="button"
            variant="ghost"
            className="w-full justify-start text-muted-foreground"
            onClick={handleClearFilters}
          >
            <XIcon />
            Clear filters
          </Button>
        ) : null}
      </PopoverContent>
    </Popover>
  )
}
