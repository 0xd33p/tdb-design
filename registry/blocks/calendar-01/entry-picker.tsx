import { CheckIcon } from "lucide-react"
import { useState, type ReactElement, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function Picker({
  trigger,
  children,
  width = "w-60",
  onOpenChange,
}: {
  trigger: ReactElement
  children: (close: () => void) => ReactNode
  width?: string
  onOpenChange?: (open: boolean) => void
}) {
  const [open, setOpen] = useState(false)

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    onOpenChange?.(nextOpen)
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger render={trigger} />
      <PopoverContent align="start" sideOffset={6} className={width}>
        {children(() => handleOpenChange(false))}
      </PopoverContent>
    </Popover>
  )
}

export function PickerOption({
  icon,
  label,
  selected,
  onSelect,
}: {
  icon?: ReactNode
  label: string
  selected: boolean
  onSelect: () => void
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      aria-label={label}
      aria-pressed={selected}
      className="w-full justify-start"
      onClick={onSelect}
    >
      {icon ? (
        <span className="flex size-4 shrink-0 items-center justify-center">
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1 truncate text-left">{label}</span>
      {selected ? <CheckIcon className="shrink-0" /> : null}
    </Button>
  )
}
