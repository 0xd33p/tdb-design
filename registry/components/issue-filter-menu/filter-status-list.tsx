import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { StatusIcon } from "@/registry/components/issue-metadata/issue-icons"
import { formatIssueCount } from "./format-issue-count"

export type FilterStatusOption = {
  value: string
  label: string
  count: number
  selected: boolean
}

type FilterStatusListProps = {
  options: FilterStatusOption[]
  onSelect: (value: string) => void
}

export function FilterStatusList({ options, onSelect }: FilterStatusListProps) {
  return (
    <>
      {options.map((option) => (
        <Button
          key={option.value}
          type="button"
          variant="ghost"
          aria-pressed={option.selected}
          className="w-full justify-start"
          onClick={() => onSelect(option.value)}
        >
          <StatusIcon value={option.value} />
          <span>{option.label}</span>
          <span className="ml-auto text-muted-foreground tabular-nums">
            {formatIssueCount(option.count)}
          </span>
          {option.selected ? <CheckIcon className="shrink-0" /> : null}
        </Button>
      ))}
    </>
  )
}
