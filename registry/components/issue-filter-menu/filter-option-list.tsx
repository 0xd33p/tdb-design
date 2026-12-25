import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { normalizeSearchText } from "@/registry/components/issue-metadata/search"
import { formatIssueCount } from "./format-issue-count"

export type FilterOption = {
  value: string
  label: string
  icon: ReactNode
  count: number
  selected: boolean
}

type FilterOptionListProps = {
  ariaLabel: string
  placeholder: string
  emptyMessage: string
  options: FilterOption[]
  onSelect: (value: string) => void
}

export function FilterOptionList({
  ariaLabel,
  placeholder,
  emptyMessage,
  options,
  onSelect,
}: FilterOptionListProps) {
  const listId = useId()
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([])
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(-1)
  const normalized = normalizeSearchText(query)
  const filtered = options.filter((option) =>
    normalizeSearchText(option.label).includes(normalized),
  )
  const activeOptionId =
    activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined

  function handleQueryChange(value: string) {
    setQuery(value)
    setActiveIndex(-1)
  }

  function activateOption(index: number) {
    setActiveIndex(index)
    optionRefs.current[index]?.scrollIntoView({ block: "nearest" })
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (filtered.length === 0) {
      return
    }
    if (event.key === "ArrowDown") {
      event.preventDefault()
      const current = Math.min(activeIndex, filtered.length - 1)
      activateOption((current + 1) % filtered.length)
      return
    }
    if (event.key === "ArrowUp") {
      event.preventDefault()
      activateOption(activeIndex <= 0 ? filtered.length - 1 : activeIndex - 1)
      return
    }
    if (event.key === "Enter") {
      event.preventDefault()
      const option = filtered[activeIndex] ?? filtered[0]
      if (option) {
        onSelect(option.value)
      }
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Input
        aria-label={ariaLabel}
        placeholder={placeholder}
        autoComplete="off"
        autoFocus
        aria-activedescendant={activeOptionId}
        aria-controls={listId}
        value={query}
        onChange={(event) => handleQueryChange(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      {filtered.length === 0 ? (
        <div className="py-2 text-center text-muted-foreground">
          {emptyMessage}
        </div>
      ) : (
        <div
          id={listId}
          data-slot="issue-filter-options"
          className="flex max-h-64 flex-col overflow-y-auto"
        >
          {filtered.map((option, index) => (
            <Button
              key={option.value}
              id={`${listId}-option-${index}`}
              ref={(node) => {
                optionRefs.current[index] = node
              }}
              type="button"
              variant="ghost"
              aria-pressed={option.selected}
              data-active={index === activeIndex}
              className="w-full justify-start data-[active=true]:bg-accent"
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => onSelect(option.value)}
            >
              {option.icon}
              <span className="truncate">{option.label}</span>
              <span className="ml-auto text-muted-foreground tabular-nums">
                {formatIssueCount(option.count)}
              </span>
              {option.selected ? <CheckIcon className="shrink-0" /> : null}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}
