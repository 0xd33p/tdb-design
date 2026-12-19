import { useState } from "react"
import { PlusIcon, TagIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import {
  IssuePicker,
  PickerEmpty,
  PickerGroupLabel,
  PickerItem,
  PickerList,
  PickerSearch,
} from "./issue-menu"
import { labelDotClassName } from "../label-colors"
import type { IssueLabelCreator, IssueOption } from "../types"

type LabelGroup = {
  name: string
  options: IssueOption[]
}

export function LabelsPicker({
  labels,
  labelOptions,
  variant = "pill",
  onCreateLabel,
  onChange,
}: {
  labels: string[]
  labelOptions: IssueOption[]
  variant?: "pill" | "property"
  onCreateLabel?: IssueLabelCreator
  onChange: (labels: string[]) => void
}) {
  const [query, setQuery] = useState("")
  const [createdOptions, setCreatedOptions] = useState<IssueOption[]>([])
  const [creating, setCreating] = useState(false)
  const options = [
    ...labelOptions,
    ...createdOptions.filter(
      (created) =>
        !labelOptions.some((option) => option.value === created.value),
    ),
  ]
  const selectedOptions = labels
    .map((value) => options.find((option) => option.value === value))
    .filter((option): option is IssueOption => Boolean(option))
  const trimmed = query.trim()
  const normalized = trimmed.toLowerCase()
  const filtered = options.filter((option) =>
    option.label.toLowerCase().includes(normalized),
  )
  const groups = filtered.reduce<LabelGroup[]>((result, option) => {
    const name = option.group ?? "Workspace labels"
    const group = result.find((candidate) => candidate.name === name)
    if (group) {
      group.options.push(option)
    } else {
      result.push({ name, options: [option] })
    }
    return result
  }, [])

  function toggleLabel(value: string, checked: boolean) {
    onChange(
      checked
        ? [...labels, value]
        : labels.filter((label) => label !== value),
    )
  }

  async function createLabel() {
    if (!trimmed || !onCreateLabel || creating) {
      return
    }
    setCreating(true)
    try {
      const created = await onCreateLabel(trimmed)
      if (!created) {
        return
      }
      setCreatedOptions((current) =>
        current.some((option) => option.value === created.value)
          ? current
          : [...current, created],
      )
      onChange(labels.includes(created.value) ? labels : [...labels, created.value])
      setQuery("")
    } finally {
      setCreating(false)
    }
  }

  return (
    <IssuePicker
      trigger={
        variant === "property" ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label={
              selectedOptions.length > 0
                ? `Edit labels: ${selectedOptions.map((option) => option.label).join(", ")}`
                : "Edit labels"
            }
            className="h-auto min-h-7 w-fit max-w-full flex-wrap justify-start gap-1.5 rounded-full border-0 px-1 py-0.5 font-normal text-foreground"
          >
            {selectedOptions.map((option) => (
              <span
                key={option.value}
                className="flex h-6 shrink-0 items-center gap-1.5 rounded-full border border-border bg-muted/30 px-2 text-xs"
              >
                <span
                  className={`size-2 shrink-0 rounded-full ${labelDotClassName(option.color)}`}
                  aria-hidden="true"
                />
                {option.label}
              </span>
            ))}
            <PlusIcon className="size-3.5 text-muted-foreground" />
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="rounded-full"
          >
            {selectedOptions.length > 0 ? (
              <>
                <span className="flex -space-x-1" aria-hidden="true">
                  {selectedOptions.map((option) => (
                    <span
                      key={option.value}
                      className={`size-2.5 rounded-full ring-2 ring-background ${labelDotClassName(option.color)}`}
                    />
                  ))}
                </span>
                {`${selectedOptions.length} ${selectedOptions.length === 1 ? "label" : "labels"}`}
              </>
            ) : (
              <>
                <TagIcon />
                Labels
              </>
            )}
          </Button>
        )
      }
    >
      {() => (
        <>
          <PickerSearch
            label="Add labels"
            placeholder="Add labels..."
            shortcut="L"
            value={query}
            onChange={setQuery}
          />
          {groups.length === 0 ? (
            trimmed.length > 0 && onCreateLabel ? (
              <PickerList>
                <PickerItem
                  icon={<PlusIcon className="size-3.5" />}
                  label={`Create "${trimmed}"`}
                  onSelect={() => void createLabel()}
                />
              </PickerList>
            ) : (
              <PickerEmpty>No labels found.</PickerEmpty>
            )
          ) : (
            <PickerList>
              {groups.map((group, index) => (
                <div key={group.name} className="contents">
                  {index > 0 ? <Separator className="my-1" /> : null}
                  <PickerGroupLabel>{group.name}</PickerGroupLabel>
                  {group.options.map((option) => (
                    <label
                      key={option.value}
                      className="flex min-h-8 cursor-default items-center gap-2 rounded-xl px-2 py-1.5 text-sm select-none hover:bg-accent has-[:focus-visible]:bg-accent"
                    >
                      <Checkbox
                        aria-label={option.label}
                        checked={labels.includes(option.value)}
                        onCheckedChange={(checked) =>
                          toggleLabel(option.value, Boolean(checked))
                        }
                      />
                      <span
                        className={`size-2.5 shrink-0 rounded-full ${labelDotClassName(option.color)}`}
                        aria-hidden="true"
                      />
                      <span className="flex-1 truncate">{option.label}</span>
                    </label>
                  ))}
                </div>
              ))}
            </PickerList>
          )}
        </>
      )}
    </IssuePicker>
  )
}
