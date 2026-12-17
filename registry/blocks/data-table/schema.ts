import { z } from "zod"

export const dataTableCellSchema = z.enum([
  "text",
  "badge",
  "status",
  "input",
  "select",
  "detail",
])

export const dataTableColumnSchema = z.object({
  key: z.string(),
  header: z.string(),
  cell: dataTableCellSchema,
  hideable: z.boolean().optional(),
  options: z.array(z.string()).optional(),
  avatars: z.record(z.string(), z.string()).optional(),
  placeholder: z.string().optional(),
  doneValues: z.array(z.string()).optional(),
})

export const dataTableRowSchema = z
  .object({
    id: z.union([z.number(), z.string()]),
  })
  .catchall(z.union([z.string(), z.number()]))

export const dataTableActionSchema = z.object({
  label: z.string(),
  destructive: z.boolean().optional(),
  separatorBefore: z.boolean().optional(),
})

export const dataTableViewSchema = z.object({
  value: z.string(),
  label: z.string(),
  count: z.number().optional(),
})

export const dataTableDetailChartSchema = z.object({
  xKey: z.string(),
  series: z.array(
    z.object({
      key: z.string(),
      label: z.string(),
    }),
  ),
  data: z.array(z.record(z.string(), z.union([z.string(), z.number()]))),
})

export const dataTableDetailSchema = z.object({
  description: z.string(),
  trend: z.string(),
  summary: z.string(),
  chart: dataTableDetailChartSchema.optional(),
})

export const dataTableLabelsSchema = z.object({
  selectAll: z.string(),
  selectRow: z.string(),
  drag: z.string(),
  empty: z.string(),
  selected: z.string(),
  selectedOne: z.string(),
  deleteSelected: z.string(),
  clearSelection: z.string(),
  view: z.string(),
  selectView: z.string(),
  columns: z.string(),
  add: z.string(),
  actions: z.string(),
  more: z.string(),
  saveLoading: z.string(),
  saveSuccess: z.string(),
  saveError: z.string(),
  rowsPerPage: z.string(),
  page: z.string(),
  firstPage: z.string(),
  previousPage: z.string(),
  nextPage: z.string(),
  lastPage: z.string(),
  detailSubmit: z.string(),
  detailDone: z.string(),
})

export type DataTableLabels = z.infer<typeof dataTableLabelsSchema>

export const defaultDataTableLabels: DataTableLabels = {
  selectAll: "Select all",
  selectRow: "Select row",
  drag: "Drag to reorder",
  empty: "No results.",
  selected: "{selected} rows selected",
  selectedOne: "{selected} row selected",
  deleteSelected: "Delete",
  clearSelection: "Clear selection",
  view: "View",
  selectView: "Select a view",
  columns: "Columns",
  add: "Add",
  actions: "Actions",
  more: "Open menu",
  saveLoading: "Saving {name}",
  saveSuccess: "Done",
  saveError: "Error",
  rowsPerPage: "rows",
  page: "Page {page} of {total}",
  firstPage: "Go to first page",
  previousPage: "Go to previous page",
  nextPage: "Go to next page",
  lastPage: "Go to last page",
  detailSubmit: "Submit",
  detailDone: "Done",
}

export const dataTablePartialLabelsSchema = dataTableLabelsSchema.partial()

export const dataTableDataSchema = z.object({
  columns: z.array(dataTableColumnSchema),
  rows: z.array(dataTableRowSchema),
  views: z.array(dataTableViewSchema).min(1),
  actions: z.array(dataTableActionSchema),
  labels: dataTablePartialLabelsSchema.optional(),
  detail: dataTableDetailSchema.optional(),
})

export type DataTableCell = z.infer<typeof dataTableCellSchema>
export type DataTableColumn = z.infer<typeof dataTableColumnSchema>
export type DataTableRow = z.infer<typeof dataTableRowSchema>
export type DataTableAction = z.infer<typeof dataTableActionSchema>
export type DataTableView = z.infer<typeof dataTableViewSchema>
export type DataTableDetail = z.infer<typeof dataTableDetailSchema>
export type DataTableDetailChart = z.infer<typeof dataTableDetailChartSchema>
export type DataTableData = z.infer<typeof dataTableDataSchema>
export type DataTableOnCellChange = (
  row: DataTableRow,
  columnKey: string,
  value: string,
) => void

export function resolveLabels(labels?: Partial<DataTableLabels>): DataTableLabels {
  return { ...defaultDataTableLabels, ...labels }
}

export function stringValue(value: string | number | null | undefined) {
  return value == null ? "" : String(value)
}

export function formatLabel(
  template: string,
  values: Record<string, string | number>,
) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}
