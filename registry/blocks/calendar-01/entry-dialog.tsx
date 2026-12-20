import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { EntryForm } from "./entry-form"
import type { CalendarEntryDraft, EntryConflict } from "./entry-draft"
import type { RoomSlot } from "./room-board-utils"
import type { Calendar01Data, CalendarLabels } from "./schema"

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
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl"
      >
        <DialogHeader className="sr-only">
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
          layout="dialog"
          onSubmit={onSubmit}
          onSaved={onClose}
        />
      </DialogContent>
    </Dialog>
  )
}
