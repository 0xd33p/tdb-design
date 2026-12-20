import { Button } from "@/components/ui/button"
import { DialogClose, DialogFooter } from "@/components/ui/dialog"
import type { CalendarLabels } from "./schema"

export type EntryFormLayout = "dialog" | "embedded"

type EntryFormFooterProps = {
  layout: EntryFormLayout
  labels: CalendarLabels["common"]
  onCancel?: () => void
}

export function EntryFormFooter({
  layout,
  labels,
  onCancel,
}: EntryFormFooterProps) {
  const dialogLayout = layout === "dialog"

  return (
    <DialogFooter
      className={
        dialogLayout
          ? "m-0 shrink-0 flex-row items-center justify-between gap-3 border-t border-border px-5 py-3 sm:justify-between"
          : undefined
      }
    >
      {onCancel ? (
        <Button
          type="button"
          variant={dialogLayout ? "ghost" : "outline"}
          onClick={onCancel}
        >
          {labels.cancel}
        </Button>
      ) : (
        <DialogClose
          render={
            <Button type="button" variant={dialogLayout ? "ghost" : "outline"} />
          }
        >
          {labels.cancel}
        </DialogClose>
      )}
      <Button type="submit">{labels.save}</Button>
    </DialogFooter>
  )
}
