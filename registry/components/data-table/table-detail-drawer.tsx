import * as React from "react"
import { TrendingUpIcon, UserRoundIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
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
import { Separator } from "@/components/ui/separator"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import { TableDetailChart } from "@/registry/components/data-table/table-detail-chart"
import {
  stringValue,
  type DataTableColumn,
  type DataTableDetail,
  type DataTableLabels,
  type DataTableRow,
} from "@/registry/components/data-table/schema"

type TableDetailDrawerProps = {
  triggerLabel: string
  row: DataTableRow
  columns: DataTableColumn[]
  labels: DataTableLabels
  detail?: DataTableDetail
}

function TableDetailField({
  row,
  column,
}: {
  row: DataTableRow
  column: DataTableColumn
}) {
  const baseId = React.useId().replace(/:/g, "")
  const fieldId = `${baseId}-${column.key}`
  const value = stringValue(row[column.key])
  const unassigned =
    value === "" ||
    (column.placeholder !== undefined && value === column.placeholder)
  const options =
    column.options && !unassigned && !column.options.includes(value)
      ? [value, ...column.options]
      : (column.options ?? [])

  return (
    <div className="flex flex-col gap-3">
      <Label htmlFor={fieldId}>{column.header}</Label>
      {options.length > 0 && column.cell !== "text" ? (
        <Select
          defaultValue={unassigned ? undefined : value}
          items={options.map((option) => ({ label: option, value: option }))}
        >
          <SelectTrigger id={fieldId} className="w-full">
            <SelectValue placeholder={column.placeholder}>
              {(selected) =>
                selected ? (
                  column.avatars ? (
                    <PersonAvatar
                      person={{
                        name: String(selected),
                        avatarUrl: column.avatars[String(selected)],
                      }}
                      variant="avatar-name"
                    />
                  ) : (
                    String(selected)
                  )
                ) : column.placeholder ? (
                  <>
                    <UserRoundIcon
                      className="text-muted-foreground"
                      data-slot="assignee-placeholder-icon"
                    />
                    {column.placeholder}
                  </>
                ) : null
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {options.map((option) => (
                <SelectItem key={option} value={option}>
                  {column.avatars ? (
                    <PersonAvatar
                      person={{
                        name: option,
                        avatarUrl: column.avatars[option],
                      }}
                      variant="avatar-name"
                    />
                  ) : (
                    option
                  )}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      ) : (
        <Input id={fieldId} defaultValue={value} />
      )}
    </div>
  )
}

export function TableDetailDrawer({
  triggerLabel,
  row,
  columns,
  labels,
  detail,
}: TableDetailDrawerProps) {
  const detailColumns = columns.filter((column) => column.cell === "detail")
  const formColumns = columns.filter((column) => column.cell !== "detail")
  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger
        render={
          <Button
            variant="link"
            className="w-fit px-0 text-left text-foreground"
          />
        }
      >
        {triggerLabel}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="gap-1">
          <DrawerTitle>{triggerLabel}</DrawerTitle>
          {detail?.description ? (
            <DrawerDescription>{detail.description}</DrawerDescription>
          ) : null}
        </DrawerHeader>
        <div className="flex flex-col gap-4 overflow-y-auto px-4 text-sm">
          {detail?.chart ? (
            <>
              <TableDetailChart chart={detail.chart} />
              <Separator />
              <div className="grid gap-2">
                <div className="flex gap-2 leading-none font-medium">
                  {detail.trend} <TrendingUpIcon className="size-4" />
                </div>
                <div className="text-muted-foreground">{detail.summary}</div>
              </div>
              <Separator />
            </>
          ) : null}
          <form className="flex flex-col gap-4">
            {detailColumns.map((column) => (
              <TableDetailField key={column.key} row={row} column={column} />
            ))}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {formColumns.map((column) => (
                <TableDetailField key={column.key} row={row} column={column} />
              ))}
            </div>
          </form>
        </div>
        <DrawerFooter>
          <Button>{labels.detailSubmit}</Button>
          <DrawerClose render={<Button variant="outline" />}>
            {labels.detailDone}
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
