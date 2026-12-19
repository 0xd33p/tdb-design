import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { EntryForm } from "./entry-form"
import type { CalendarEntryDraft, EntryConflict } from "./entry-draft"
import type { RoomSlot } from "./room-board-utils"
import type { Calendar01Data, CalendarLabels } from "./schema"
import { ScrollDialogContent } from "./scroll-dialog-content"

interface EntryDialogProps {
  slot?: RoomSlot
  referenceDate: Date
  calendar: Calendar01Data["calendar"]
  labels: CalendarLabels
  onClose: () => void
  onSubmit: (draft: CalendarEntryDraft) => EntryConflict | null
}

export function EntryDialog({
  slot,
  referenceDate,
  calendar,
  labels,
  onClose,
  onSubmit,
}: EntryDialogProps) {
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <ScrollDialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{labels.add}</DialogTitle>
          <DialogDescription>{labels.addDescription}</DialogDescription>
        </DialogHeader>
        <EntryForm
          key={
            slot
              ? `${slot.roomId}-${slot.date}-${slot.startTime}`
              : "calendar"
          }
          slot={slot}
          referenceDate={referenceDate}
          calendar={calendar}
          labels={labels}
          onSubmit={onSubmit}
          onSaved={onClose}
        />
      </ScrollDialogContent>
    </Dialog>
  )
}
