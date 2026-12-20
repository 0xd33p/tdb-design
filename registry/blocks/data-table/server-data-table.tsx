"use client"

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"
import type { ReactNode } from "react"
import { useMemo } from "react"
import {
  type ColumnDef,
  type RowData,
  tableFeatures,
  useTable,
} from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  resolveLabels,
  type DataTableLabels,
} from "./schema"
import { TablePagination } from "./table-pagination"

const serverFeatures = tableFeatures({})

export type ServerDataTableFeatures = typeof serverFeatures

export type ServerDataTablePagination = {
  page: number
  size: number
  count: number
  pages: number
  onPageChange: (page: number) => void
  onSizeChange: (size: number) => void
}

export type ServerDataTableSort = {
  value: string | undefined
  columns: readonly string[]
  onChange: (sort: string | undefined) => void
}

export type ServerDataTableProps<TData extends RowData> = {
  columns: ColumnDef<ServerDataTableFeatures, TData>[]
  data: TData[]
  labels?: Partial<DataTableLabels>
  pagination?: ServerDataTablePagination
  pageSizes?: readonly number[]
  sort?: ServerDataTableSort
  onRowClick?: (row: TData) => void
  empty?: ReactNode
}

function nextSort(current: string | undefined, field: string) {
  if (current === field) return `-${field}`
  if (current === `-${field}`) return undefined
  return field
}

export function ServerDataTable<TData extends RowData>({
  columns,
  data,
  labels,
  pagination,
  pageSizes,
  sort,
  onRowClick,
  empty,
}: ServerDataTableProps<TData>) {
  const resolvedLabels = useMemo(() => resolveLabels(labels), [labels])
  const table = useTable({
    features: serverFeatures,
    data,
    columns,
  })

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="sticky top-0 z-10 bg-muted">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const field = header.column.id
                  const label = header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )
                  if (!sort?.columns.includes(field)) {
                    return <TableHead key={header.id}>{label}</TableHead>
                  }
                  const direction =
                    sort.value === field
                      ? "ascending"
                      : sort.value === `-${field}`
                        ? "descending"
                        : "none"
                  const Icon =
                    direction === "ascending"
                      ? ArrowUp
                      : direction === "descending"
                        ? ArrowDown
                        : ArrowUpDown
                  return (
                    <TableHead key={header.id} aria-sort={direction}>
                      <Button
                        variant="ghost"
                        onClick={() => sort.onChange(nextSort(sort.value, field))}
                      >
                        {label}
                        <Icon />
                      </Button>
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className={onRowClick ? "cursor-pointer" : undefined}
                  onClick={
                    onRowClick
                      ? (event) => {
                          if (
                            (event.target as HTMLElement).closest(
                              "a,button,[role='menuitem'],[role='dialog']",
                            )
                          ) {
                            return
                          }
                          onRowClick(row.original)
                        }
                      : undefined
                  }
                >
                  {row.getAllCells().map((cell) => (
                    <TableCell key={cell.id}>
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  {empty ?? resolvedLabels.empty}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {pagination ? (
        <TablePagination
          labels={resolvedLabels}
          pageSizes={pageSizes}
          pageIndex={pagination.page - 1}
          pageSize={pagination.size}
          pageCount={pagination.pages}
          canPreviousPage={pagination.page > 1}
          canNextPage={pagination.page < pagination.pages}
          onPageSizeChange={pagination.onSizeChange}
          onFirstPage={() => pagination.onPageChange(1)}
          onPreviousPage={() => pagination.onPageChange(pagination.page - 1)}
          onNextPage={() => pagination.onPageChange(pagination.page + 1)}
          onLastPage={() => pagination.onPageChange(pagination.pages)}
        />
      ) : null}
    </div>
  )
}
