import { format } from "date-fns"
import { enGB } from "date-fns/locale"
import { PencilIcon, Trash2Icon } from "lucide-react"
import { useState } from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { MarkdownEditor } from "@/registry/components/markdown-editor/markdown-editor"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import { DATE_KEY } from "./calendar-grid"
import {
  calendarKindLabel,
  CALENDAR_KIND_BAR,
} from "./calendar-kind"
import { EntryForm } from "./entry-form"
import type { CalendarEntryDraft, EntryConflict } from "./entry-draft"
import { formatLabel } from "./format-label"
import type { Calendar01Data, CalendarEntry, CalendarLabels } from "./schema"
import { ScrollDialogContent } from "./scroll-dialog-content"

const Row = ({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) => (
  <div className="flex flex-col gap-0.5">
    <dt className="text-xs text-muted-foreground">{label}</dt>
    <dd className="text-sm">{children}</dd>
  </div>
)

interface EntryDetailDialogProps {
  entry: CalendarEntry
  referenceDate: Date
  calendar: Calendar01Data["calendar"]
  labels: CalendarLabels
  canEdit: boolean
  canDelete: boolean
  onClose: () => void
  onSave: (draft: CalendarEntryDraft, entryId: string) => EntryConflict | null
  onDelete: (entryId: string) => void
}

export function EntryDetailDialog({
  entry,
  referenceDate,
  calendar,
  labels,
  canEdit,
  canDelete,
  onClose,
  onSave,
  onDelete,
}: EntryDetailDialogProps) {
  const [editing, setEditing] = useState(false)
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const startsAt = new Date(entry.startsAt)
  const endsAt = new Date(entry.endsAt)
  const time = entry.allDay
    ? `${format(startsAt, DATE_KEY, { locale: enGB })} – ${format(new Date(endsAt.getTime() - 1), DATE_KEY, { locale: enGB })}`
    : `${format(startsAt, "HH:mm d MMM yyyy", { locale: enGB })} – ${format(endsAt, "HH:mm d MMM yyyy", { locale: enGB })}`
  const place = [entry.roomName, entry.branchName, entry.location]
    .filter(Boolean)
    .join(" · ")
  const guest = [entry.guestName, entry.guestOrg].filter(Boolean).join(" · ")
  const minutes = Math.round((endsAt.getTime() - startsAt.getTime()) / 60000)

  return (
    <>
      <Dialog
        open
        onOpenChange={(open) => {
          if (!open) {
            setEditing(false)
            onClose()
          }
        }}
      >
        <ScrollDialogContent className="sm:max-w-lg">
          {editing ? (
            <>
              <DialogHeader>
                <DialogTitle>{labels.edit}</DialogTitle>
                <DialogDescription>{labels.editDescription}</DialogDescription>
              </DialogHeader>
              <EntryForm
                entry={entry}
                referenceDate={referenceDate}
                calendar={calendar}
                labels={labels}
                onSubmit={(draft) => onSave(draft, entry.id)}
                onSaved={() => setEditing(false)}
                onCancel={() => setEditing(false)}
              />
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>{entry.title}</DialogTitle>
                <DialogDescription>
                  <Badge
                    variant="outline"
                    className={CALENDAR_KIND_BAR[entry.kind]}
                  >
                    {calendarKindLabel(entry.kind, labels)}
                  </Badge>
                </DialogDescription>
              </DialogHeader>
              <dl className="flex flex-col gap-4">
                <Row label={labels.detail.time}>{time}</Row>
                {!entry.allDay && (
                  <Row label={labels.detail.duration}>
                    {formatLabel(labels.detail.minutes, { count: minutes })}
                  </Row>
                )}
                {place && <Row label={labels.detail.place}>{place}</Row>}
                {entry.departmentName && (
                  <Row label={labels.detail.department}>
                    {entry.departmentName}
                  </Row>
                )}
                {entry.kind === "visit" && guest && (
                  <Row label={labels.detail.guest}>{guest}</Row>
                )}
                {entry.projectId && entry.projectName && (
                  <Row label={labels.detail.project}>
                    <span className="flex items-center gap-2">
                      {entry.projectKey && (
                        <Badge variant="outline">{entry.projectKey}</Badge>
                      )}
                      <span>{entry.projectName}</span>
                    </span>
                  </Row>
                )}
                {entry.note && (
                  <Row label={labels.detail.note}>
                    <MarkdownEditor
                      value={entry.note}
                      ariaLabel={labels.detail.note}
                      minHeightClassName="min-h-0"
                      editable={false}
                      dragHandle={false}
                    />
                  </Row>
                )}
                {entry.attendees && entry.attendees.length > 0 && (
                  <Row label={labels.detail.attendees}>
                    <ul className="flex flex-col gap-1">
                      {entry.attendees.map((attendee) => (
                        <li
                          key={attendee.id}
                          className="flex items-center gap-2"
                        >
                          <PersonAvatar person={attendee} />
                          <span className="truncate">{attendee.name}</span>
                        </li>
                      ))}
                    </ul>
                  </Row>
                )}
                {entry.createdByName && (
                  <Row label={labels.detail.createdBy}>
                    {entry.createdByName}
                  </Row>
                )}
              </dl>
              <DialogFooter>
                {canDelete && (
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => setConfirmingDelete(true)}
                  >
                    <Trash2Icon />
                    {labels.common.delete}
                  </Button>
                )}
                <Button type="button" variant="outline" onClick={onClose}>
                  {labels.common.cancel}
                </Button>
                {canEdit && (
                  <Button type="button" onClick={() => setEditing(true)}>
                    <PencilIcon />
                    {labels.common.edit}
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </ScrollDialogContent>
      </Dialog>
      <AlertDialog
        open={confirmingDelete}
        onOpenChange={setConfirmingDelete}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{labels.delete}</AlertDialogTitle>
            <AlertDialogDescription>
              {labels.deleteIntro} <strong>{entry.title}</strong>{" "}
              {labels.deleteOutro}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{labels.common.cancel}</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={(event) => {
                event.preventDefault()
                onDelete(entry.id)
              }}
            >
              {labels.common.delete}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
