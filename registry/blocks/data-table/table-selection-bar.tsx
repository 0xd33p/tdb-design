import { Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { formatLabel, type DataTableLabels } from "./schema"

export type TableSelectionBarProps = {
  labels: DataTableLabels
  selectedCount: number
  onDelete: () => void
}

export function TableSelectionBar({
  labels,
  selectedCount,
  onDelete,
}: TableSelectionBarProps) {
  if (selectedCount === 0) {
    return null
  }

  const label = formatLabel(
    selectedCount === 1 ? labels.selectedOne : labels.selected,
    { selected: selectedCount },
  )

  return (
    <div
      role="status"
      data-slot="table-selection-bar"
      className="fixed bottom-6 left-1/2 z-50 flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-3 rounded-lg border bg-popover px-4 py-2 text-sm whitespace-nowrap text-popover-foreground shadow-lg"
    >
      <span>{label}</span>
      <Button
        variant="ghost"
        size="sm"
        className="h-7 gap-1.5 px-2 text-destructive hover:bg-destructive/10 hover:text-destructive"
        onClick={onDelete}
      >
        <Trash2Icon />
        {labels.deleteSelected}
      </Button>
    </div>
  )
}
