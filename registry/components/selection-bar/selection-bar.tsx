import { Trash2Icon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export type SelectionBarLabels = {
  selected: string
  selectedOne: string
  deleteSelected: string
  clearSelection: string
}

export type SelectionBarProps = {
  selectedCount: number
  labels?: Partial<SelectionBarLabels>
  onDelete: () => void
  onClearSelection: () => void
}

const defaultSelectionBarLabels: SelectionBarLabels = {
  selected: "{selected} rows selected",
  selectedOne: "{selected} row selected",
  deleteSelected: "Delete",
  clearSelection: "Clear selection",
}

function formatSelectionLabel(template: string, selectedCount: number) {
  return template.replace(/\{selected\}/g, String(selectedCount))
}

export function SelectionBar({
  selectedCount,
  labels,
  onDelete,
  onClearSelection,
}: SelectionBarProps) {
  if (selectedCount === 0) {
    return null
  }

  const resolvedLabels = { ...defaultSelectionBarLabels, ...labels }
  const label = formatSelectionLabel(
    selectedCount === 1
      ? resolvedLabels.selectedOne
      : resolvedLabels.selected,
    selectedCount,
  )

  return (
    <div
      role="status"
      data-slot="selection-bar"
      className="fixed bottom-6 left-1/2 z-50 flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-3 rounded-lg border bg-popover px-4 py-2 text-sm whitespace-nowrap text-popover-foreground shadow-lg"
    >
      <span>{label}</span>
      <Button
        variant="ghost"
        size="icon"
        aria-label={resolvedLabels.clearSelection}
        onClick={onClearSelection}
      >
        <XIcon />
      </Button>
      <Button
        variant="default"
        size="sm"
        className="h-7 gap-1.5 bg-danger px-2 text-danger-foreground hover:bg-danger/90 hover:text-danger-foreground"
        onClick={onDelete}
      >
        <Trash2Icon />
        {resolvedLabels.deleteSelected}
      </Button>
    </div>
  )
}
