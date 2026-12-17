import * as React from "react"
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core"
import { restrictToVerticalAxis } from "@dnd-kit/modifiers"
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { FlexRender, type ReactTable, type Row } from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SelectionBar } from "@/registry/components/selection-bar/selection-bar"
import { DraggableRow } from "./draggable-row"
import { features } from "./features"
import type { DataTableLabels, DataTableRow } from "./schema"
import { TablePagination } from "./table-pagination"

type TableDataSectionProps = {
  table: ReactTable<typeof features, DataTableRow>
  dataIds: UniqueIdentifier[]
  labels: DataTableLabels
  onDragEnd: (event: DragEndEvent) => void
  onDeleteSelected: () => void
  onClearSelection: () => void
  reorderable?: boolean
}

function StaticRow({ row }: { row: Row<typeof features, DataTableRow> }) {
  return (
    <TableRow data-state={row.getIsSelected() && "selected"}>
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id}>
          <FlexRender cell={cell} />
        </TableCell>
      ))}
    </TableRow>
  )
}

export function TableDataSection({
  table,
  dataIds,
  labels,
  onDragEnd,
  onDeleteSelected,
  onClearSelection,
  reorderable = true,
}: TableDataSectionProps) {
  const sortableId = React.useId()
  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {}),
  )
  const rows = table.getRowModel().rows
  const selectedCount = table.getFilteredSelectedRowModel().rows.length

  const tableElement = (
    <Table>
      <TableHeader className="sticky top-0 z-10 bg-muted">
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id} colSpan={header.colSpan}>
                {header.isPlaceholder ? null : <FlexRender header={header} />}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody
        className={
          reorderable ? "**:data-[slot=table-cell]:first:w-8" : undefined
        }
      >
        {rows?.length ? (
          reorderable ? (
            <SortableContext
              items={dataIds}
              strategy={verticalListSortingStrategy}
            >
              {rows.map((row) => (
                <DraggableRow key={row.id} row={row} />
              ))}
            </SortableContext>
          ) : (
            rows.map((row) => <StaticRow key={row.id} row={row} />)
          )
        ) : (
          <TableRow>
            <TableCell
              colSpan={table.getAllColumns().length}
              className="h-24 text-center"
            >
              {labels.empty}
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )

  return (
    <>
      <div className="overflow-hidden rounded-lg border">
        {reorderable ? (
          <DndContext
            collisionDetection={closestCenter}
            modifiers={[restrictToVerticalAxis]}
            onDragEnd={onDragEnd}
            sensors={sensors}
            id={sortableId}
          >
            {tableElement}
          </DndContext>
        ) : (
          tableElement
        )}
      </div>
      <TablePagination
        labels={labels}
        pageIndex={table.state.pagination.pageIndex}
        pageSize={table.state.pagination.pageSize}
        pageCount={table.getPageCount()}
        canPreviousPage={table.getCanPreviousPage()}
        canNextPage={table.getCanNextPage()}
        onPageSizeChange={(pageSize) => table.setPageSize(pageSize)}
        onFirstPage={() => table.setPageIndex(0)}
        onPreviousPage={() => table.previousPage()}
        onNextPage={() => table.nextPage()}
        onLastPage={() => table.setPageIndex(table.getPageCount() - 1)}
      />
      <SelectionBar
        labels={labels}
        selectedCount={selectedCount}
        onDelete={onDeleteSelected}
        onClearSelection={onClearSelection}
      />
    </>
  )
}
