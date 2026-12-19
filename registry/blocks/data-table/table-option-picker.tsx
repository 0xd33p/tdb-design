import { useState, type ReactNode } from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type TableOptionPickerProps = {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
  trigger: ReactNode
  renderOptionIcon?: (option: string) => ReactNode
}

export function TableOptionPicker({
  label,
  value,
  options,
  onChange,
  trigger,
  renderOptionIcon,
}: TableOptionPickerProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const searchLabel = `Change ${label.toLowerCase()}`
  const normalized = query.trim().toLowerCase()
  const filtered = options.filter((option) =>
    option.toLowerCase().includes(normalized),
  )

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (!nextOpen) {
      setQuery("")
    }
  }

  function select(option: string) {
    onChange(option)
    setOpen(false)
    setQuery("")
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        render={
          <button
            type="button"
            className="w-fit cursor-pointer rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
          />
        }
      >
        {trigger}
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={6}>
        <div className="relative">
          <Input
            aria-label={searchLabel}
            placeholder={`${searchLabel}...`}
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pr-10"
          />
          <Kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2">
            {label.charAt(0).toUpperCase()}
          </Kbd>
        </div>
        <div className="flex flex-col">
          {filtered.length === 0 ? (
            <div className="py-2 text-center text-muted-foreground">
              No options found.
            </div>
          ) : (
            filtered.map((option) => {
              const selected = option === value
              const optionIcon = renderOptionIcon?.(option)
              return (
                <Button
                  key={option}
                  type="button"
                  variant="ghost"
                  aria-label={`Set ${label.toLowerCase()} to ${option}`}
                  className="w-full justify-start"
                  onClick={() => select(option)}
                >
                  {optionIcon ? (
                    <span className="flex shrink-0 items-center justify-center">
                      {optionIcon}
                    </span>
                  ) : null}
                  <span className="min-w-0 flex-1 truncate text-left">
                    {option}
                  </span>
                  {selected ? <CheckIcon className="shrink-0" /> : null}
                  <span className="shrink-0 text-muted-foreground tabular-nums">
                    {options.indexOf(option) + 1}
                  </span>
                </Button>
              )
            })
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
