"use client"

import type { ReactNode } from "react"
import {
  ChartGanttIcon,
  LayoutGridIcon,
  ListIcon,
  SlidersHorizontalIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type ListDisplay = "list" | "board" | "timeline"

export type DisplayOption<T extends string = ListDisplay> = {
  value: T
  label: string
  icon: ReactNode
}

export type DisplayOptionsMenuProps<T extends string = ListDisplay> = {
  value: T
  onValueChange: (value: T) => void
  options?: readonly DisplayOption<T>[]
  layouts?: readonly T[]
  triggerLabel?: string
  listLabel?: string
  boardLabel?: string
  timelineLabel?: string
}

const optionClassName =
  "h-8 gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground data-checked:bg-muted data-checked:text-foreground focus:data-checked:bg-muted focus:data-checked:text-foreground [&_[data-slot=dropdown-menu-radio-item-indicator]]:hidden"

export function DisplayOptionsMenu<T extends string = ListDisplay>({
  value,
  onValueChange,
  options,
  layouts,
  triggerLabel = "Display options",
  listLabel = "List",
  boardLabel = "Board",
  timelineLabel = "Timeline",
}: DisplayOptionsMenuProps<T>) {
  const defaultOptions = [
    { value: "list" as const, label: listLabel, icon: <ListIcon /> },
    { value: "board" as const, label: boardLabel, icon: <LayoutGridIcon /> },
    {
      value: "timeline" as const,
      label: timelineLabel,
      icon: <ChartGanttIcon />,
    },
  ]
  const visibleLayouts: readonly string[] = layouts ?? ["list", "board"]
  const visibleOptions = (
    options ??
    defaultOptions.filter((option) =>
      visibleLayouts.includes(option.value),
    )
  ) as readonly DisplayOption<T>[]
  const selected = visibleOptions.find((option) => option.value === value)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            aria-label={triggerLabel}
            className="text-muted-foreground max-md:size-9 max-md:px-0 data-[popup-open]:bg-muted data-[popup-open]:text-foreground"
          />
        }
      >
        {selected?.icon ?? <SlidersHorizontalIcon />}
        {selected ? (
          <span className="max-md:sr-only">{selected.label}</span>
        ) : null}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={6}
        className="w-auto min-w-0 rounded-full p-1.5"
      >
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next) => {
            const option = visibleOptions.find(
              (candidate) => candidate.value === next,
            )
            if (option) {
              onValueChange(option.value)
            }
          }}
          className="flex items-center gap-1"
        >
          {visibleOptions.map((option) => (
            <DropdownMenuRadioItem
              key={option.value}
              value={option.value}
              closeOnClick
              className={optionClassName}
            >
              {option.icon}
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
