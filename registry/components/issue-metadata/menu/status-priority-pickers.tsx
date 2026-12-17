import { useState } from "react"
import { EllipsisIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PriorityIcon, StatusIcon } from "../issue-icons"
import {
  IssuePicker,
  PickerEmpty,
  PickerItem,
  PickerList,
  PickerSearch,
} from "./issue-menu"
import { optionLabel } from "./option-label"
import type { IssueOption } from "../types"

type PickerVariant = "pill" | "row"

const rowTriggerClassName =
  "h-7 w-fit max-w-full justify-start gap-2 rounded-full border-0 px-1 font-normal text-foreground"

function pickerTriggerProps(variant: PickerVariant) {
  return variant === "row"
    ? {
        variant: "ghost" as const,
        className: rowTriggerClassName,
      }
    : {
        variant: "outline" as const,
        className: "rounded-full",
      }
}

export function StatusPicker({
  status,
  statuses,
  variant = "pill",
  onChange,
}: {
  status: string
  statuses: IssueOption[]
  variant?: PickerVariant
  onChange: (value: string) => void
}) {
  const [query, setQuery] = useState("")
  const normalized = query.trim().toLowerCase()
  const filtered = statuses.filter((option) =>
    option.label.toLowerCase().includes(normalized),
  )

  return (
    <IssuePicker
      trigger={
        <Button type="button" size="sm" {...pickerTriggerProps(variant)}>
          <StatusIcon value={status} />
          {optionLabel(statuses, status, "Status")}
        </Button>
      }
    >
      {(close) => (
        <>
          <PickerSearch
            label="Change status"
            placeholder="Change status..."
            shortcut="S"
            value={query}
            onChange={setQuery}
          />
          <PickerList>
            {filtered.length === 0 ? (
              <PickerEmpty>No statuses found.</PickerEmpty>
            ) : (
              filtered.map((option) => (
                <PickerItem
                  key={option.value}
                  icon={<StatusIcon value={option.value} />}
                  label={option.label}
                  selected={option.value === status}
                  shortcut={String(statuses.indexOf(option) + 1)}
                  onSelect={() => {
                    onChange(option.value)
                    setQuery("")
                    close()
                  }}
                />
              ))
            )}
          </PickerList>
        </>
      )}
    </IssuePicker>
  )
}

export function PriorityPicker({
  priority,
  priorities,
  variant = "pill",
  onChange,
}: {
  priority: string
  priorities: IssueOption[]
  variant?: PickerVariant
  onChange: (value: string) => void
}) {
  const [query, setQuery] = useState("")
  const current = priority || "none"
  const normalized = query.trim().toLowerCase()
  const filtered = priorities.filter((option) =>
    option.label.toLowerCase().includes(normalized),
  )
  const hasPriority = current !== "none"

  return (
    <IssuePicker
      trigger={
        <Button type="button" size="sm" {...pickerTriggerProps(variant)}>
          {variant === "row" ? (
            <>
              <PriorityIcon value={current} />
              {optionLabel(
                priorities,
                current,
                hasPriority ? "Priority" : "No priority",
              )}
            </>
          ) : (
            <>
              {hasPriority ? (
                <PriorityIcon value={current} />
              ) : (
                <EllipsisIcon />
              )}
              {hasPriority
                ? optionLabel(priorities, current, "Priority")
                : "Priority"}
            </>
          )}
        </Button>
      }
    >
      {(close) => (
        <>
          <PickerSearch
            label="Set priority"
            placeholder="Set priority to..."
            shortcut="P"
            value={query}
            onChange={setQuery}
          />
          <PickerList>
            {filtered.length === 0 ? (
              <PickerEmpty>No priorities found.</PickerEmpty>
            ) : (
              filtered.map((option) => (
                <PickerItem
                  key={option.value}
                  icon={<PriorityIcon value={option.value} />}
                  label={option.label}
                  selected={option.value === current}
                  shortcut={String(priorities.indexOf(option))}
                  onSelect={() => {
                    onChange(option.value)
                    setQuery("")
                    close()
                  }}
                />
              ))
            )}
          </PickerList>
        </>
      )}
    </IssuePicker>
  )
}
