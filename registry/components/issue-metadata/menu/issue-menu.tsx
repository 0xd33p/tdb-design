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
}

export function IssuePicker({
  trigger,
  children,
  width = "w-64",
}: IssuePickerProps) {
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={trigger} />
      <PopoverContent
        align="start"
        sideOffset={6}
        className={`gap-0 overflow-hidden rounded-2xl p-0 ${width}`}
      >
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
    <div className="relative border-b border-border">
      <Input
        aria-label={label}
        placeholder={placeholder}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 rounded-none border-0 bg-transparent pr-10 pl-3 text-sm shadow-none focus-visible:ring-0 dark:bg-transparent"
      />
      <Kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 bg-muted-foreground/10">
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
      size="sm"
      aria-label={label}
      className="h-8 w-full justify-start gap-2 rounded-xl px-2 font-normal"
      onClick={onSelect}
    >
      {icon ? (
        <span className="flex size-4 shrink-0 items-center justify-center">
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1 truncate text-left">{label}</span>
      {selected ? <CheckIcon className="size-4 shrink-0" /> : null}
      {shortcut ? (
        <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
          {shortcut}
        </span>
      ) : null}
    </Button>
  )
}

export function PickerList({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-0.5 p-1">{children}</div>
}

export function PickerGroupLabel({ children }: { children: ReactNode }) {
  return (
    <div className="px-2 pt-2 pb-1 text-xs text-muted-foreground">
      {children}
    </div>
  )
}

export function PickerEmpty({ children }: { children: ReactNode }) {
  return (
    <div className="px-2 py-6 text-center text-sm text-muted-foreground">
      {children}
    </div>
  )
}
