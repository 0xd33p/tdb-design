"use client"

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

export type DisplayOptionsMenuProps<T extends ListDisplay = ListDisplay> = {
  value: T
  onValueChange: (value: T) => void
  layouts?: readonly T[]
  triggerLabel?: string
  listLabel?: string
  boardLabel?: string
  timelineLabel?: string
}

const optionClassName =
  "h-8 gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground data-checked:bg-muted data-checked:text-foreground focus:data-checked:bg-muted focus:data-checked:text-foreground [&_[data-slot=dropdown-menu-radio-item-indicator]]:hidden"

export function DisplayOptionsMenu<T extends ListDisplay = ListDisplay>({
  value,
  onValueChange,
  layouts,
  triggerLabel = "Display options",
  listLabel = "List",
  boardLabel = "Board",
  timelineLabel = "Timeline",
}: DisplayOptionsMenuProps<T>) {
  const visibleLayouts: readonly ListDisplay[] = layouts ?? ["list", "board"]
  const options = [
    { value: "list" as const, label: listLabel, icon: <ListIcon /> },
    { value: "board" as const, label: boardLabel, icon: <LayoutGridIcon /> },
    {
      value: "timeline" as const,
      label: timelineLabel,
      icon: <ChartGanttIcon />,
    },
  ].filter((option) => visibleLayouts.includes(option.value))

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={triggerLabel}
            className="text-muted-foreground data-[popup-open]:bg-muted data-[popup-open]:text-foreground"
          />
        }
      >
        <SlidersHorizontalIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={6}
        className="w-auto min-w-0 rounded-full p-1.5"
      >
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next) => {
            const option = options.find((candidate) => candidate.value === next)
            if (option) {
              onValueChange(option.value as T)
            }
          }}
          className="flex items-center gap-1"
        >
          {options.map((option) => (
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
