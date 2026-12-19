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
            variant="outline"
            aria-label="Filter projects"
            data-active={hasActiveFilters}
            className="max-md:size-9 max-md:px-0 data-[active=true]:bg-muted data-[active=true]:text-foreground"
          />
        }
      >
        <ListFilterIcon />
        <span className="max-md:sr-only">Filter</span>
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={6} aria-label="Project filters">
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
                    className="w-full justify-start"
                    onClick={() => handleCategoryChange(category.value)}
                  >
                    <Icon className="text-muted-foreground" />
                    <span>{category.label}</span>
                    <ChevronRightIcon className="ml-auto text-muted-foreground" />
                  </Button>
                )
              })}
              {categories.length === 0 ? (
                <div className="py-2 text-center text-muted-foreground">
                  No filters found.
                </div>
              ) : null}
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
              <span className="font-medium">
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
                      aria-pressed={selected}
                      className="w-full justify-start"
                      onClick={() => selectStatus(status.value)}
                    >
                      <StatusIcon value={status.value} />
                      <span>{status.label}</span>
                      <span className="ml-auto text-muted-foreground tabular-nums">
                        {formatProjectCount(countByStatus(status.value))}
                      </span>
                      {selected ? (
                        <CheckIcon className="shrink-0" />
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
                      aria-pressed={selected}
                      className="w-full justify-start"
                      onClick={() => selectLead(person.id)}
                    >
                      <UserRoundIcon className="text-muted-foreground" />
                      <span className="truncate">{person.name}</span>
                      <span className="ml-auto text-muted-foreground tabular-nums">
                        {formatProjectCount(countByLead(person.id))}
                      </span>
                      {selected ? (
                        <CheckIcon className="shrink-0" />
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
                      aria-pressed={selected}
                      className="w-full justify-start"
                      onClick={() => selectHealth(option.value)}
                    >
                      <HealthIcon value={option.value} />
                      <span className="truncate">{option.label}</span>
                      <span className="ml-auto text-muted-foreground tabular-nums">
                        {formatProjectCount(countByHealth(option.value))}
                      </span>
                      {selected ? (
                        <CheckIcon className="shrink-0" />
                      ) : null}
                    </Button>
                  )
                })
              : null}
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
