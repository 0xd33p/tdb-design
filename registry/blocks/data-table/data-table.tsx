"use client"

import * as React from "react"
import type { DragEndEvent, UniqueIdentifier } from "@dnd-kit/core"
import { arrayMove } from "@dnd-kit/sortable"
import {
  useTable,
  type ColumnFiltersState,
  type ColumnVisibilityState,
  type SortingState,
} from "@tanstack/react-table"

import { Toaster } from "@/components/ui/sonner"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { createDataTableColumns } from "./columns"
import { features } from "./features"
import {
  resolveLabels,
  type DataTableAction,
  type DataTableData,
  type DataTableOnCellChange,
  type DataTableRow,
} from "./schema"
import { TableDataSection } from "./table-data-section"
import { TableToolbar } from "./table-toolbar"

export type DataTableProps = {
  data: DataTableData
  onRowAction?: (action: DataTableAction, row: DataTableRow) => void
  onCellChange?: DataTableOnCellChange
  onRowsDelete?: (rows: DataTableRow[]) => void
  onAdd?: () => void
  onViewChange?: (view: string) => void
  reorderable?: boolean
}

export function DataTable({
  data: tableData,
  onRowAction,
  onCellChange,
  onRowsDelete,
  onAdd,
  onViewChange,
  reorderable = true,
}: DataTableProps) {
  const labels = React.useMemo(
    () => resolveLabels(tableData.labels),
    [tableData.labels],
  )
  const [orderedIds, setOrderedIds] = React.useState<UniqueIdentifier[] | null>(
    null,
  )
  const [deletedIds, setDeletedIds] = React.useState<Record<string, boolean>>(
    {},
  )
  const [cellEdits, setCellEdits] = React.useState<
    Record<string, Record<string, string>>
  >({})
  const baseRows = React.useMemo(() => {
    const activeRows = tableData.rows.filter(
      (row) => !deletedIds[String(row.id)],
    )
    if (!orderedIds) {
      return activeRows
    }
    const byId = new Map(
      activeRows.map((row) => [String(row.id), row] as const),
    )
    const ordered = orderedIds
      .map((id) => byId.get(String(id)))
      .filter((row): row is DataTableRow => row !== undefined)
    const orderedKeys = new Set(ordered.map((row) => String(row.id)))
    const remaining = activeRows.filter(
      (row) => !orderedKeys.has(String(row.id)),
    )
    return [...ordered, ...remaining]
  }, [tableData.rows, orderedIds, deletedIds])
  const rows = React.useMemo(
    () =>
      baseRows.map((row) => {
        const edits = cellEdits[String(row.id)]
        return edits ? { ...row, ...edits } : row
      }),
    [baseRows, cellEdits],
  )
  const [rowSelection, setRowSelection] = React.useState({})
  const [columnVisibility, setColumnVisibility] =
    React.useState<ColumnVisibilityState>({})
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  )
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  })
  const defaultView = tableData.views[0]?.value ?? "outline"
  const [view, setView] = React.useState(defaultView)
  const dataIds = React.useMemo<UniqueIdentifier[]>(
    () => rows.map(({ id }) => id),
    [rows],
  )
  const handleCellChange = React.useCallback<DataTableOnCellChange>(
    (row, columnKey, value) => {
      const nextRow = { ...row, [columnKey]: value }
      setCellEdits((current) => ({
        ...current,
        [String(row.id)]: { ...current[String(row.id)], [columnKey]: value },
      }))
      onCellChange?.(nextRow, columnKey, value)
    },
    [onCellChange],
  )
  const columns = React.useMemo(
    () =>
      createDataTableColumns({
        data: tableData,
        labels,
        onRowAction,
        onCellChange: handleCellChange,
        reorderable,
      }),
    [tableData, labels, onRowAction, handleCellChange, reorderable],
  )
  const table = useTable({
    features,
    data: rows,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      pagination,
    },
    getRowId: (row) => row.id.toString(),
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
  })

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!active || !over || active.id === over.id) {
      return
    }
    setOrderedIds((current) => {
      const ids = current ?? dataIds
      const oldIndex = ids.indexOf(active.id)
      const newIndex = ids.indexOf(over.id)
      if (oldIndex < 0 || newIndex < 0) {
        return current
      }
      return arrayMove(ids, oldIndex, newIndex)
    })
  }

  function handleViewChange(nextView: string) {
    setView(nextView)
    onViewChange?.(nextView)
  }

  function handleClearSelection() {
    setRowSelection({})
  }

  function handleDeleteSelected() {
    const selectedRows = table
      .getFilteredSelectedRowModel()
      .rows.map((row) => row.original)
    if (selectedRows.length === 0) {
      return
    }
    setDeletedIds((current) => {
      const next = { ...current }
      for (const row of selectedRows) {
        next[String(row.id)] = true
      }
      return next
    })
    setRowSelection({})
    onRowsDelete?.(selectedRows)
  }

  const columnOptions = table
    .getAllColumns()
    .filter(
      (column) =>
        typeof column.accessorFn !== "undefined" && column.getCanHide(),
    )
    .map((column) => ({
      id: column.id,
      label:
        tableData.columns.find((item) => item.key === column.id)?.header ??
        column.id,
      visible: column.getIsVisible(),
    }))

  return (
    <>
      <Tabs
        value={view}
        onValueChange={(value) => {
          if (typeof value === "string") {
            handleViewChange(value)
          }
        }}
        className="w-full flex-col justify-start gap-6"
      >
        <TableToolbar
          views={tableData.views}
          view={view}
          labels={labels}
          columnOptions={columnOptions}
          onViewChange={handleViewChange}
          onToggleColumn={(id, visible) => {
            const column = table.getAllColumns().find((item) => item.id === id)
            column?.toggleVisibility(visible)
          }}
          onAdd={onAdd}
        />
        {tableData.views.map((item, index) => (
          <TabsContent
            key={item.value}
            value={item.value}
            className={
              index === 0
                ? "relative flex flex-col gap-4 overflow-auto px-4 lg:px-6"
                : "flex flex-col px-4 lg:px-6"
            }
          >
            {index === 0 ? (
              <TableDataSection
                table={table}
                dataIds={dataIds}
                labels={labels}
                onDragEnd={handleDragEnd}
                onDeleteSelected={handleDeleteSelected}
                onClearSelection={handleClearSelection}
                reorderable={reorderable}
              />
            ) : (
              <div className="aspect-video w-full flex-1 rounded-lg border border-dashed" />
            )}
          </TabsContent>
        ))}
      </Tabs>
      <Toaster />
    </>
  )
}
