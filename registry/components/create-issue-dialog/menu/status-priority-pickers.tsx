import { useState } from "react"
import { EllipsisIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PriorityIcon, StatusIcon } from "./issue-icons"
import {
  IssuePicker,
  PickerEmpty,
  PickerItem,
  PickerList,
  PickerSearch,
} from "./issue-menu"
import { optionLabel } from "./option-label"
import type { CreateIssueDialogOption } from "../types"

export function StatusPicker({
  status,
  statuses,
  onChange,
}: {
  status: string
  statuses: CreateIssueDialogOption[]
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
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-full"
        >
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
  onChange,
}: {
  priority: string
  priorities: CreateIssueDialogOption[]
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
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-full"
        >
          {hasPriority ? <PriorityIcon value={current} /> : <EllipsisIcon />}
          {hasPriority ? optionLabel(priorities, current, "Priority") : "Priority"}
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
