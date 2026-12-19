import { useState } from "react"
import {
  BotIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleDashedIcon,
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
import { StatusIcon } from "@/registry/components/issue-metadata/issue-icons"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"

export type IssueFilterMenuItem = {
  status: string
  assignee?: string | null
}

export type IssueFilterMenuProps = {
  statuses: IssueOption[]
  people: IssuePerson[]
  issues: IssueFilterMenuItem[]
  statusFilter: string | null
  assigneeFilter: string | null
  hasActiveFilters?: boolean
  onStatusFilterChange: (status: string | null) => void
  onAssigneeFilterChange: (assignee: string | null) => void
  onClearFilters?: () => void
}

type FilterCategory = "status" | "assignee" | "agent"

function formatIssueCount(count: number) {
  return `${count} ${count === 1 ? "issue" : "issues"}`
}

export function IssueFilterMenu({
  statuses,
  people,
  issues,
  statusFilter,
  assigneeFilter,
  hasActiveFilters: hasActiveFiltersProp,
  onStatusFilterChange,
  onAssigneeFilterChange,
  onClearFilters,
}: IssueFilterMenuProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<FilterCategory | null>(
    null,
  )
  const normalizedQuery = query.trim().toLowerCase()
  const assignees = people.filter((person) => person.kind !== "bot")
  const agents = people.filter((person) => person.kind === "bot")
  const hasActiveFilters =
    hasActiveFiltersProp ??
    (statusFilter !== null || assigneeFilter !== null)
  const categoryOptions: { value: FilterCategory; label: string }[] = [
    { value: "status", label: "Status" },
    { value: "assignee", label: "Assignee" },
    { value: "agent", label: "Agent" },
  ]
  const categories = categoryOptions.filter((category) =>
    category.label.toLowerCase().includes(normalizedQuery),
  )

  function countByStatus(value: string) {
    return issues.filter((issue) => issue.status === value).length
  }

  function countByAssignee(value: string) {
    return issues.filter((issue) => issue.assignee === value).length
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

  function handleClearFilters() {
    if (onClearFilters) {
      onClearFilters()
    } else {
      onStatusFilterChange(null)
      onAssigneeFilterChange(null)
    }
    handleOpenChange(false)
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Filter issues"
            data-active={hasActiveFilters}
            className="text-muted-foreground data-[active=true]:bg-muted data-[active=true]:text-foreground"
          />
        }
      >
        <ListFilterIcon />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={6}
        aria-label="Issue filters"
        className="w-64 gap-0 overflow-hidden rounded-xl p-0"
      >
        {activeCategory === null ? (
          <>
            <div className="relative border-b border-border p-1.5">
              <Input
                aria-label="Add filter"
                placeholder="Add filter..."
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-8 border-0 bg-transparent pr-8 pl-1.5 text-xs shadow-none focus-visible:ring-0 dark:bg-transparent"
              />
              <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[0.625rem] text-muted-foreground">
                F
              </span>
            </div>
            <div className="flex flex-col gap-0.5 p-1">
              {categories.map((category) => {
                const Icon =
                  category.value === "status"
                    ? CircleDashedIcon
                    : category.value === "assignee"
                      ? UserRoundIcon
                      : BotIcon
                return (
                  <Button
                    key={category.value}
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-8 w-full justify-start gap-2 rounded-lg px-2 font-normal"
                    onClick={() => handleCategoryChange(category.value)}
                  >
                    <Icon className="text-muted-foreground" />
                    <span>{category.label}</span>
                    <ChevronRightIcon className="ml-auto size-3.5 text-muted-foreground" />
                  </Button>
                )
              })}
              {categories.length === 0 ? (
                <div className="px-2 py-4 text-center text-xs text-muted-foreground">
                  No filters found.
                </div>
              ) : null}
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-0.5 p-1">
            <div className="flex items-center gap-1 px-1 py-1">
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="Back to filters"
                className="text-muted-foreground"
                onClick={() => setActiveCategory(null)}
              >
                <ChevronLeftIcon />
              </Button>
              <span className="text-xs font-medium">
                {categories.find(
                  (category) => category.value === activeCategory,
                )?.label ??
                  (activeCategory === "status"
                    ? "Status"
                    : activeCategory === "assignee"
                      ? "Assignee"
                      : "Agent")}
              </span>
            </div>
            {activeCategory === "status"
              ? statuses.map((status) => {
                  const selected = statusFilter === status.value
                  return (
                    <Button
                      key={status.value}
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-pressed={selected}
                      className="h-8 w-full justify-start gap-2 rounded-lg px-2 font-normal"
                      onClick={() => selectStatus(status.value)}
                    >
                      <StatusIcon value={status.value} />
                      <span>{status.label}</span>
                      <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                        {formatIssueCount(countByStatus(status.value))}
                      </span>
                      {selected ? (
                        <CheckIcon className="size-3.5 shrink-0" />
                      ) : null}
                    </Button>
                  )
                })
              : null}
            {activeCategory === "assignee"
              ? assignees.map((person) => {
                  const selected = assigneeFilter === person.id
                  return (
                    <Button
                      key={person.id}
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-pressed={selected}
                      className="h-8 w-full justify-start gap-2 rounded-lg px-2 font-normal"
                      onClick={() => selectAssignee(person.id)}
                    >
                      <UserRoundIcon className="text-muted-foreground" />
                      <span className="truncate">{person.name}</span>
                      <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                        {formatIssueCount(countByAssignee(person.id))}
                      </span>
                      {selected ? (
                        <CheckIcon className="size-3.5 shrink-0" />
                      ) : null}
                    </Button>
                  )
                })
              : null}
            {activeCategory === "agent" ? (
              agents.length > 0 ? (
                agents.map((agent) => {
                  const selected = assigneeFilter === agent.id
                  return (
                    <Button
                      key={agent.id}
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-pressed={selected}
                      className="h-8 w-full justify-start gap-2 rounded-lg px-2 font-normal"
                      onClick={() => selectAssignee(agent.id)}
                    >
                      <BotIcon className="text-muted-foreground" />
                      <span className="truncate">{agent.name}</span>
                      <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                        {formatIssueCount(countByAssignee(agent.id))}
                      </span>
                      {selected ? (
                        <CheckIcon className="size-3.5 shrink-0" />
                      ) : null}
                    </Button>
                  )
                })
              ) : (
                <div className="px-2 py-4 text-center text-xs text-muted-foreground">
                  No agents
                </div>
              )
            ) : null}
          </div>
        )}
        {hasActiveFilters ? (
          <div className="border-t border-border p-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 w-full justify-start gap-2 rounded-lg px-2 font-normal text-muted-foreground"
              onClick={handleClearFilters}
            >
              <XIcon />
              Clear filters
            </Button>
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  )
}
