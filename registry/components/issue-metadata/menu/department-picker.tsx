import { useState } from "react"
import { Building2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  IssuePicker,
  PickerEmpty,
  PickerItem,
  PickerList,
  PickerSearch,
} from "./issue-menu"
import { optionLabel } from "./option-label"
import { pickerTriggerProps, type PickerVariant } from "./picker-trigger"
import { normalizeSearchText } from "../search"
import type { IssueOption } from "../types"

export function DepartmentPicker({
  department,
  departments,
  variant = "pill",
  onChange,
}: {
  department: string | null
  departments: IssueOption[]
  variant?: PickerVariant
  onChange: (value: string | null) => void
}) {
  const [query, setQuery] = useState("")
  const normalized = normalizeSearchText(query)
  const filtered = departments.filter((option) =>
    normalizeSearchText(option.label).includes(normalized),
  )
  const showNoDepartment = normalizeSearchText("No department").includes(
    normalized,
  )
  const fallback = variant === "row" ? "No department" : "Department"

  return (
    <IssuePicker
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          setQuery("")
        }
      }}
      trigger={
        <Button type="button" {...pickerTriggerProps(variant)}>
          <Building2Icon className="text-muted-foreground" />
          {department === null
            ? fallback
            : optionLabel(departments, department, fallback)}
        </Button>
      }
    >
      {(close) => (
        <>
          <PickerSearch
            label="Set department"
            placeholder="Set department..."
            shortcut="D"
            value={query}
            onChange={setQuery}
          />
          <PickerList>
            {showNoDepartment ? (
              <PickerItem
                icon={<Building2Icon className="text-muted-foreground" />}
                label="No department"
                selected={department === null}
                shortcut="0"
                onSelect={() => {
                  onChange(null)
                  setQuery("")
                  close()
                }}
              />
            ) : null}
            {filtered.map((option) => (
              <PickerItem
                key={option.value}
                icon={<Building2Icon />}
                label={option.label}
                selected={option.value === department}
                onSelect={() => {
                  onChange(option.value)
                  setQuery("")
                  close()
                }}
              />
            ))}
            {!showNoDepartment && filtered.length === 0 ? (
              <PickerEmpty>No departments found.</PickerEmpty>
            ) : null}
          </PickerList>
        </>
      )}
    </IssuePicker>
  )
}
