"use client"

import { LayoutGridIcon, ListIcon, SlidersHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type ListDisplay = "list" | "board"

export type DisplayOptionsMenuProps = {
  value: ListDisplay
  onValueChange: (value: ListDisplay) => void
  triggerLabel?: string
  listLabel?: string
  boardLabel?: string
}

const optionClassName =
  "h-8 gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground data-checked:bg-muted data-checked:text-foreground focus:data-checked:bg-muted focus:data-checked:text-foreground [&_[data-slot=dropdown-menu-radio-item-indicator]]:hidden"

export function DisplayOptionsMenu({
  value,
  onValueChange,
  triggerLabel = "Display options",
  listLabel = "List",
  boardLabel = "Board",
}: DisplayOptionsMenuProps) {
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
            if (next === "list" || next === "board") {
              onValueChange(next)
            }
          }}
          className="flex items-center gap-1"
        >
          <DropdownMenuRadioItem
            value="list"
            closeOnClick
            className={optionClassName}
          >
            <ListIcon />
            {listLabel}
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem
            value="board"
            closeOnClick
            className={optionClassName}
          >
            <LayoutGridIcon />
            {boardLabel}
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
