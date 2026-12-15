import { ChevronDownIcon, Columns3Icon, PlusIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TabsList, TabsTrigger } from "@/components/ui/tabs"
import type {
  DataTableLabels,
  DataTableView,
} from "@/registry/components/data-table/schema"

export type TableColumnOption = {
  id: string
  label: string
  visible: boolean
}

export type TableToolbarProps = {
  views: DataTableView[]
  view: string
  labels: DataTableLabels
  columnOptions: TableColumnOption[]
  onViewChange: (view: string) => void
  onToggleColumn: (id: string, visible: boolean) => void
  onAdd?: () => void
}

export function TableToolbar({
  views,
  view,
  labels,
  columnOptions,
  onViewChange,
  onToggleColumn,
  onAdd,
}: TableToolbarProps) {
  return (
    <div className="flex items-center justify-between px-4 lg:px-6">
      <Label htmlFor="view-selector" className="sr-only">
        {labels.view}
      </Label>
      <Select
        value={view}
        onValueChange={(value) => {
          if (value !== null) {
            onViewChange(value)
          }
        }}
        items={views.map((item) => ({
          label: item.label,
          value: item.value,
        }))}
      >
        <SelectTrigger
          className="flex w-fit @4xl/main:hidden"
          size="sm"
          id="view-selector"
        >
          <SelectValue placeholder={labels.selectView} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {views.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <TabsList className="hidden **:data-[slot=badge]:size-5 **:data-[slot=badge]:rounded-full **:data-[slot=badge]:bg-muted-foreground/30 **:data-[slot=badge]:px-1 @4xl/main:flex">
        {views.map((item) => (
          <TabsTrigger key={item.value} value={item.value}>
            {item.label}
            {item.count === undefined ? null : (
              <Badge variant="secondary">{item.count}</Badge>
            )}
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="outline" size="sm" />}
          >
            <Columns3Icon data-icon="inline-start" />
            {labels.columns}
            <ChevronDownIcon data-icon="inline-end" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-32">
            {columnOptions.map((column) => (
              <DropdownMenuCheckboxItem
                key={column.id}
                className="capitalize"
                checked={column.visible}
                onCheckedChange={(value) =>
                  onToggleColumn(column.id, !!value)
                }
              >
                {column.label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="outline" size="sm" onClick={onAdd}>
          <PlusIcon />
          <span className="hidden lg:inline">{labels.add}</span>
        </Button>
      </div>
    </div>
  )
}
