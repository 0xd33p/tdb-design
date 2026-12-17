import { CircleCheckIcon, LoaderIcon, TagIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import type {
  DataTableColumn,
  DataTableOnCellChange,
  DataTableRow,
} from "@/registry/components/data-table/schema"
import { TableOptionPicker } from "@/registry/components/data-table/table-option-picker"

type OptionCellProps = {
  column: DataTableColumn
  row: DataTableRow
  value: string
  onCellChange?: DataTableOnCellChange
}

function StatusIcon({ done }: { done: boolean }) {
  return done ? (
    <CircleCheckIcon className="text-success" />
  ) : (
    <LoaderIcon className="text-warning" />
  )
}

function badgeClassName(interactive: boolean) {
  return interactive
    ? "px-1.5 text-muted-foreground transition-colors hover:bg-muted"
    : "px-1.5 text-muted-foreground"
}

export function BadgeCell({
  column,
  row,
  value,
  onCellChange,
}: OptionCellProps) {
  const options = column.options ?? []
  const interactive = options.length > 0 && onCellChange !== undefined
  const badge = (
    <Badge variant="outline" className={badgeClassName(interactive)}>
      {value}
    </Badge>
  )
  return (
    <div className="w-32">
      {interactive ? (
        <TableOptionPicker
          label={column.header}
          value={value}
          options={options}
          onChange={(next) => onCellChange(row, column.key, next)}
          renderOptionIcon={() => (
            <TagIcon className="text-muted-foreground" />
          )}
          trigger={badge}
        />
      ) : (
        badge
      )}
    </div>
  )
}

export function StatusCell({
  column,
  row,
  value,
  onCellChange,
}: OptionCellProps) {
  const options = column.options ?? []
  const doneValues = column.doneValues ?? []
  const interactive = options.length > 0 && onCellChange !== undefined
  const badge = (
    <Badge variant="outline" className={badgeClassName(interactive)}>
      <StatusIcon done={doneValues.includes(value)} />
      {value}
    </Badge>
  )
  if (!interactive) {
    return badge
  }
  return (
    <TableOptionPicker
      label={column.header}
      value={value}
      options={options}
      onChange={(next) => onCellChange(row, column.key, next)}
      renderOptionIcon={(option) => (
        <StatusIcon done={doneValues.includes(option)} />
      )}
      trigger={badge}
    />
  )
}
