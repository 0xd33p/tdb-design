import { ChevronLeftIcon, ChevronRightIcon, ListFilterIcon, XIcon } from "lucide-react"
import { useState, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { CalendarLabels } from "./schema"

export type CalendarFilterOption = {
  value: string
  label: string
}

export type CalendarFilterDefinition = {
  id: string
  label: string
  icon?: ReactNode
  allLabel: string
  options: CalendarFilterOption[]
  value: string | undefined
  onChange: (value: string | undefined) => void
}

interface CalendarFilterMenuProps {
  filters: CalendarFilterDefinition[]
  labels: CalendarLabels
  onClearAll?: () => void
}

const ALL = "__all__"

function FilterOptions({ filter }: { filter: CalendarFilterDefinition }) {
  return (
    <DropdownMenuRadioGroup
      value={filter.value ?? ALL}
      onValueChange={(value) => filter.onChange(value === ALL ? undefined : value)}
    >
      <DropdownMenuRadioItem value={ALL} closeOnClick>
        {filter.allLabel}
      </DropdownMenuRadioItem>
      {filter.options.map((option) => (
        <DropdownMenuRadioItem
          key={option.value}
          value={option.value}
          closeOnClick
        >
          {option.label}
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
  )
}

export function CalendarFilterMenu({
  filters,
  labels,
  onClearAll,
}: CalendarFilterMenuProps) {
  const [openFilterId, setOpenFilterId] = useState<string | null>(null)
  const activeCount = filters.filter((filter) => filter.value !== undefined).length
  const nested = filters.length > 1
  const openFilter = filters.find((filter) => filter.id === openFilterId)
  const clearAll = () => {
    if (onClearAll) onClearAll()
    else for (const filter of filters) filter.onChange(undefined)
  }
  const clearItem = activeCount > 0 && (
    <>
      <DropdownMenuSeparator />
      <DropdownMenuItem onClick={clearAll}>
        <XIcon />
        {labels.filters.clearFilters}
      </DropdownMenuItem>
    </>
  )

  return (
    <DropdownMenu onOpenChange={(open) => open || setOpenFilterId(null)}>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            aria-label={labels.filters.filter}
            className="max-md:relative max-md:size-9 max-md:px-0"
          />
        }
      >
        <ListFilterIcon />
        <span className="max-md:sr-only">{labels.filters.filter}</span>
        {activeCount > 0 && (
          <span className="text-primary max-md:absolute max-md:-top-1.5 max-md:-right-1.5 max-md:flex max-md:size-4 max-md:items-center max-md:justify-center max-md:rounded-full max-md:bg-background max-md:text-[10px] max-md:border">
            {activeCount}
          </span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-56">
        {nested && openFilter ? (
          <>
            <DropdownMenuItem
              closeOnClick={false}
              aria-label={`${labels.filters.back}: ${openFilter.label}`}
              onClick={() => setOpenFilterId(null)}
            >
              <ChevronLeftIcon />
              {openFilter.label}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <FilterOptions filter={openFilter} />
          </>
        ) : nested ? (
          <>
            {filters.map((filter) => (
              <DropdownMenuItem
                key={filter.id}
                closeOnClick={false}
                onClick={() => setOpenFilterId(filter.id)}
              >
                {filter.icon}
                {filter.label}
                <ChevronRightIcon className="ml-auto" />
              </DropdownMenuItem>
            ))}
            {clearItem}
          </>
        ) : (
          <>
            {filters.map((filter, index) => (
              <DropdownMenuGroup key={filter.id}>
                {index > 0 && <DropdownMenuSeparator />}
                <DropdownMenuLabel>{filter.label}</DropdownMenuLabel>
                <FilterOptions filter={filter} />
              </DropdownMenuGroup>
            ))}
            {clearItem}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
