"use client"

import { useState } from "react"
import {
  ActivityIcon,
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
import { HealthIcon } from "./project-shared"
import type { Project } from "./schema"

export type ProjectFilterMenuProps = {
  statuses: IssueOption[]
  healthOptions: IssueOption[]
  people: IssuePerson[]
  projects: Project[]
  statusFilter: string | null
  leadFilter: string | null
  healthFilter: string | null
  hasActiveFilters?: boolean
  onStatusFilterChange: (status: string | null) => void
  onLeadFilterChange: (lead: string | null) => void
  onHealthFilterChange: (health: string | null) => void
  onClearFilters?: () => void
}

type FilterCategory = "status" | "lead" | "health"

function formatProjectCount(count: number) {
  return `${count} ${count === 1 ? "project" : "projects"}`
}

export function ProjectFilterMenu({
  statuses,
  healthOptions,
  people,
  projects,
  statusFilter,
  leadFilter,
  healthFilter,
  hasActiveFilters: hasActiveFiltersProp,
  onStatusFilterChange,
  onLeadFilterChange,
  onHealthFilterChange,
  onClearFilters,
}: ProjectFilterMenuProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<FilterCategory | null>(
    null,
  )
  const normalizedQuery = query.trim().toLowerCase()
  const leads = people.filter((person) => person.kind !== "bot")
  const hasActiveFilters =
    hasActiveFiltersProp ??
    (statusFilter !== null || leadFilter !== null || healthFilter !== null)
  const categoryOptions: { value: FilterCategory; label: string }[] = [
    { value: "status", label: "Status" },
    { value: "lead", label: "Lead" },
    { value: "health", label: "Health" },
  ]
  const categories = categoryOptions.filter((category) =>
    category.label.toLowerCase().includes(normalizedQuery),
  )

  function countByStatus(value: string) {
    return projects.filter((project) => project.status === value).length
  }

  function countByLead(value: string) {
    return projects.filter((project) => project.lead === value).length
  }

  function countByHealth(value: string) {
    return projects.filter((project) => project.health === value).length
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

  function selectLead(value: string) {
    onLeadFilterChange(leadFilter === value ? null : value)
    handleOpenChange(false)
  }

  function selectHealth(value: string) {
    onHealthFilterChange(healthFilter === value ? null : value)
    handleOpenChange(false)
  }

  function handleClearFilters() {
    if (onClearFilters) {
      onClearFilters()
    } else {
      onStatusFilterChange(null)
      onLeadFilterChange(null)
      onHealthFilterChange(null)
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
            aria-label="Filter projects"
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
        aria-label="Project filters"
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
                    : category.value === "lead"
                      ? UserRoundIcon
                      : ActivityIcon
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
                    : activeCategory === "lead"
                      ? "Lead"
                      : "Health")}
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
                        {formatProjectCount(countByStatus(status.value))}
                      </span>
                      {selected ? (
                        <CheckIcon className="size-3.5 shrink-0" />
                      ) : null}
                    </Button>
                  )
                })
              : null}
            {activeCategory === "lead"
              ? leads.map((person) => {
                  const selected = leadFilter === person.id
                  return (
                    <Button
                      key={person.id}
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-pressed={selected}
                      className="h-8 w-full justify-start gap-2 rounded-lg px-2 font-normal"
                      onClick={() => selectLead(person.id)}
                    >
                      <UserRoundIcon className="text-muted-foreground" />
                      <span className="truncate">{person.name}</span>
                      <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                        {formatProjectCount(countByLead(person.id))}
                      </span>
                      {selected ? (
                        <CheckIcon className="size-3.5 shrink-0" />
                      ) : null}
                    </Button>
                  )
                })
              : null}
            {activeCategory === "health"
              ? healthOptions.map((option) => {
                  const selected = healthFilter === option.value
                  return (
                    <Button
                      key={option.value}
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-pressed={selected}
                      className="h-8 w-full justify-start gap-2 rounded-lg px-2 font-normal"
                      onClick={() => selectHealth(option.value)}
                    >
                      <HealthIcon value={option.value} />
                      <span className="truncate">{option.label}</span>
                      <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                        {formatProjectCount(countByHealth(option.value))}
                      </span>
                      {selected ? (
                        <CheckIcon className="size-3.5 shrink-0" />
                      ) : null}
                    </Button>
                  )
                })
              : null}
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
