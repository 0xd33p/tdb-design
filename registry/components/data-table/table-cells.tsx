import {
  CircleCheckIcon,
  GripVerticalIcon,
  LoaderIcon,
  UserRoundIcon,
} from "lucide-react"
import { toast } from "sonner"
import { useSortable } from "@dnd-kit/sortable"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import {
  formatLabel,
  stringValue,
  type DataTableAction,
  type DataTableColumn,
  type DataTableData,
  type DataTableLabels,
  type DataTableRow,
} from "@/registry/components/data-table/schema"
import { TableDetailDrawer } from "@/registry/components/data-table/table-detail-drawer"

export function DragHandle({ id, label }: { id: string | number; label: string }) {
  const { attributes, listeners } = useSortable({ id })
  return (
    <Button
      {...attributes}
      {...listeners}
      variant="ghost"
      size="icon"
      className="size-7 text-muted-foreground hover:bg-transparent"
    >
      <GripVerticalIcon className="size-3 text-muted-foreground" />
      <span className="sr-only">{label}</span>
    </Button>
  )
}

function getRowName(data: DataTableData, row: DataTableRow) {
  const primaryColumn =
    data.columns.find((column) => column.cell === "detail") ?? data.columns[0]
  const value = primaryColumn ? row[primaryColumn.key] : undefined
  return value === undefined ? String(row.id) : stringValue(value)
}

function InputCell({
  row,
  column,
  labels,
  rowName,
}: {
  row: DataTableRow
  column: DataTableColumn
  labels: DataTableLabels
  rowName: string
}) {
  const inputId = `${row.id}-${column.key}`
  const value = row[column.key]
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        toast.promise(new Promise((resolve) => setTimeout(resolve, 1000)), {
          loading: formatLabel(labels.saveLoading, { name: rowName }),
          success: labels.saveSuccess,
          error: labels.saveError,
        })
      }}
    >
      <Label htmlFor={inputId} className="sr-only">
        {column.header}
      </Label>
      <Input
        className="h-8 w-16 border-transparent bg-transparent px-0 shadow-none hover:bg-input/30 focus-visible:border focus-visible:bg-background dark:bg-transparent dark:hover:bg-input/30 dark:focus-visible:bg-input/30"
        defaultValue={stringValue(value)}
        id={inputId}
      />
    </form>
  )
}

function SelectCell({
  row,
  column,
}: {
  row: DataTableRow
  column: DataTableColumn
}) {
  const text = stringValue(row[column.key])
  const placeholder = column.placeholder ?? ""
  const options = column.options ?? []
  const selectId = `${row.id}-${column.key}`
  if (text && text !== placeholder) {
    return (
      <PersonAvatar
        person={{ name: text, avatarUrl: column.avatars?.[text] }}
        variant="avatar-name"
      />
    )
  }
  return (
    <>
      <Label htmlFor={selectId} className="sr-only">
        {column.header}
      </Label>
      <Select items={options.map((option) => ({ label: option, value: option }))}>
        <SelectTrigger
          className="w-38 **:data-[slot=select-value]:truncate"
          size="sm"
          id={selectId}
        >
          <SelectValue placeholder={placeholder}>
            {(value) =>
              value ? (
                <PersonAvatar
                  person={{
                    name: String(value),
                    avatarUrl: column.avatars?.[String(value)],
                  }}
                  variant="avatar-name"
                />
              ) : placeholder ? (
                <>
                  <UserRoundIcon
                    className="text-muted-foreground"
                    data-slot="assignee-placeholder-icon"
                  />
                  {placeholder}
                </>
              ) : null
            }
          </SelectValue>
        </SelectTrigger>
        <SelectContent align="end">
          <SelectGroup>
            {options.map((option) => (
              <SelectItem key={option} value={option}>
                <PersonAvatar
                  person={{
                    name: option,
                    avatarUrl: column.avatars?.[option],
                  }}
                  variant="avatar-name"
                />
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </>
  )
}

export function renderDataCell(
  column: DataTableColumn,
  row: DataTableRow,
  data: DataTableData,
  labels: DataTableLabels,
) {
  const value = stringValue(row[column.key])
  switch (column.cell) {
    case "detail":
      return (
        <TableDetailDrawer
          triggerLabel={value}
          row={row}
          columns={data.columns}
          labels={labels}
          detail={data.detail}
        />
      )
    case "badge":
      return (
        <div className="w-32">
          <Badge variant="outline" className="px-1.5 text-muted-foreground">
            {value}
          </Badge>
        </div>
      )
    case "status": {
      const done = column.doneValues?.includes(value) ?? false
      return (
        <Badge variant="outline" className="px-1.5 text-muted-foreground">
          {done ? (
            <CircleCheckIcon className="text-success" />
          ) : (
            <LoaderIcon className="text-warning" />
          )}
          {value}
        </Badge>
      )
    }
    case "input":
      return (
        <InputCell
          row={row}
          column={column}
          labels={labels}
          rowName={getRowName(data, row)}
        />
      )
    case "select":
      return <SelectCell row={row} column={column} />
    case "text":
    default:
      return value
  }
}

export function DataTableActionItem({
  action,
  row,
  onRowAction,
}: {
  action: DataTableAction
  row: DataTableRow
  onRowAction?: (action: DataTableAction, row: DataTableRow) => void
}) {
  return (
    <>
      {action.separatorBefore ? <DropdownMenuSeparator /> : null}
      <DropdownMenuItem
        variant={action.destructive ? "destructive" : undefined}
        onClick={() => onRowAction?.(action, row)}
      >
        {action.label}
      </DropdownMenuItem>
    </>
  )
}
