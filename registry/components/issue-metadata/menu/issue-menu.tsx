import { useState, type ReactElement, type ReactNode } from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type IssuePickerProps = {
  trigger: ReactElement
  children: (close: () => void) => ReactNode
  width?: string
  onOpenChange?: (open: boolean) => void
}

export function IssuePicker({
  trigger,
  children,
  width,
  onOpenChange,
}: IssuePickerProps) {
  const [open, setOpen] = useState(false)

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    onOpenChange?.(nextOpen)
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger render={trigger} />
      <PopoverContent align="start" sideOffset={6} className={width}>
        {children(() => setOpen(false))}
      </PopoverContent>
    </Popover>
  )
}

type PickerSearchProps = {
  label: string
  placeholder: string
  shortcut: string
  value: string
  onChange: (value: string) => void
}

export function PickerSearch({
  label,
  placeholder,
  shortcut,
  value,
  onChange,
}: PickerSearchProps) {
  return (
    <div className="relative">
      <Input
        aria-label={label}
        placeholder={placeholder}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="pr-10"
      />
      <Kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2">
        {shortcut}
      </Kbd>
    </div>
  )
}

type PickerItemProps = {
  icon?: ReactNode
  label: string
  selected?: boolean
  shortcut?: string
  onSelect: () => void
}

export function PickerItem({
  icon,
  label,
  selected = false,
  shortcut,
  onSelect,
}: PickerItemProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      aria-label={label}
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
      {shortcut ? (
        <span className="shrink-0 text-muted-foreground tabular-nums">
          {shortcut}
        </span>
      ) : null}
    </Button>
  )
}

export function PickerList({ children }: { children: ReactNode }) {
  return <div className="flex flex-col">{children}</div>
}

export function PickerGroupLabel({ children }: { children: ReactNode }) {
  return <div className="text-muted-foreground">{children}</div>
}

export function PickerEmpty({ children }: { children: ReactNode }) {
  return <div className="py-2 text-center text-muted-foreground">{children}</div>
}
