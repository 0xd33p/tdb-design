import { createColumnHelper, type ColumnDef } from "@tanstack/react-table"
import { EllipsisVerticalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { features } from "@/registry/components/data-table/features"
import type {
  DataTableAction,
  DataTableData,
  DataTableLabels,
  DataTableOnCellChange,
  DataTableRow,
} from "@/registry/components/data-table/schema"
import {
  DataTableActionItem,
  DragHandle,
  renderDataCell,
} from "@/registry/components/data-table/table-cells"

const columnHelper = createColumnHelper<typeof features, DataTableRow>()

type CreateColumnsOptions = {
  data: DataTableData
  labels: DataTableLabels
  onRowAction?: (action: DataTableAction, row: DataTableRow) => void
  onCellChange?: DataTableOnCellChange
  reorderable?: boolean
}

export function createDataTableColumns({
  data,
  labels,
  onRowAction,
  onCellChange,
  reorderable = true,
}: CreateColumnsOptions): ColumnDef<typeof features, DataTableRow>[] {
  const selectColumn: ColumnDef<typeof features, DataTableRow> =
    columnHelper.display({
      id: "select",
      header: ({ table }) => (
        <div className="flex items-center justify-center">
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={
              table.getIsSomePageRowsSelected() &&
              !table.getIsAllPageRowsSelected()
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            aria-label={labels.selectAll}
          />
          <span className="sr-only">{labels.selectAll}</span>
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center justify-center">
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label={labels.selectRow}
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    })

  const dragColumn: ColumnDef<typeof features, DataTableRow> =
    columnHelper.display({
      id: "drag",
      header: () => <span className="sr-only">{labels.drag}</span>,
      cell: ({ row }) => (
        <DragHandle id={row.original.id} label={labels.drag} />
      ),
    })

  const fixedColumns = reorderable
    ? [dragColumn, selectColumn]
    : [selectColumn]

  const dataColumns: ColumnDef<typeof features, DataTableRow>[] =
    data.columns.map((column) => ({
      id: column.key,
      accessorFn: (row) =>
        row[column.key] == null ? "" : String(row[column.key]),
      header: () => column.header,
      cell: ({ row }) =>
        renderDataCell(column, row.original, data, labels, onCellChange),
      enableHiding: column.hideable ?? true,
    }))

  const actionColumn: ColumnDef<typeof features, DataTableRow> =
    columnHelper.display({
      id: "actions",
      header: () => <span className="sr-only">{labels.actions}</span>,
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                className="flex size-8 text-muted-foreground data-open:bg-muted"
                size="icon"
              />
            }
          >
            <EllipsisVerticalIcon />
            <span className="sr-only">{labels.more}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-32">
            {data.actions.map((action) => (
              <DataTableActionItem
                key={action.label}
                action={action}
                row={row.original}
                onRowAction={onRowAction}
              />
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    })

  return [...fixedColumns, ...dataColumns, actionColumn]
}
