import { PlusIcon, XIcon } from "lucide-react"
import { useId, useState, type FormEvent } from "react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DialogClose } from "@/components/ui/dialog"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MarkdownEditor } from "@/registry/components/markdown-editor/markdown-editor"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import {
  type CalendarEntryDraft,
  conflictTime,
  type EntryConflict,
  initialDraft,
} from "./entry-draft"
import { formatLabel } from "./format-label"
import type { RoomSlot } from "./room-board-utils"
import {
  CALENDAR_KINDS,
  type Calendar01Data,
  type CalendarEntry,
  type CalendarKind,
  type CalendarLabels,
} from "./schema"
import { calendarKindLabel } from "./calendar-kind"
import {
  EntryFormFooter,
  type EntryFormLayout,
} from "./entry-form-footer"
import { EntryOptionFields } from "./entry-option-fields"
import { EntryTitleField } from "./entry-title-field"
import { EntryWhenFields } from "./entry-when-fields"

const NO_ROOM = "__no_room__"
const NO_DEPARTMENT = "__no_department__"
const NO_PROJECT = "__no_project__"

interface EntryFormProps {
  entry?: CalendarEntry
  slot?: RoomSlot
  referenceDate: Date
  calendar: Calendar01Data["calendar"]
  labels: CalendarLabels
  layout?: EntryFormLayout
  onSubmit: (draft: CalendarEntryDraft) => EntryConflict | null
  onSaved?: () => void
  onCancel?: () => void
}

export function EntryForm({
  entry,
  slot,
  referenceDate,
  calendar,
  labels,
  layout = "embedded",
  onSubmit,
  onSaved,
  onCancel,
}: EntryFormProps) {
  const dialogLayout = layout === "dialog"
  const id = useId()
  const fieldId = (name: string) => `${id}-${name}`
  const [draft, setDraft] = useState<CalendarEntryDraft>(() =>
    initialDraft(entry, slot, referenceDate),
  )
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [conflict, setConflict] = useState<EntryConflict | null>(null)
  const [attendeeOpen, setAttendeeOpen] = useState(false)
  const [attendeeQuery, setAttendeeQuery] = useState("")

  const selectedAttendees = draft.attendeeIds
    .map((personId) => calendar.people.find((person) => person.id === personId))
    .filter((person) => person !== undefined)
  const chosenIds = new Set(draft.attendeeIds)
  const normalizedQuery = attendeeQuery.trim().toLowerCase()
  const attendeeOptions = calendar.people.filter(
    (person) =>
      !chosenIds.has(person.id) &&
      (normalizedQuery === "" ||
        person.name.toLowerCase().includes(normalizedQuery)),
  )

  function update<K extends keyof CalendarEntryDraft>(
    key: K,
    value: CalendarEntryDraft[K],
  ) {
    setDraft((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!(key in current)) return current
      const next = { ...current }
      delete next[key]
      return next
    })
    setConflict(null)
  }

  function validate(): Record<string, string> {
    const next: Record<string, string> = {}
    if (!draft.title.trim()) {
      next.title = labels.form.titleRequired
    }
    if (draft.allDay) {
      if (!draft.startDate) next.startDate = labels.form.startDateRequired
      if (!draft.endDate) next.endDate = labels.form.endDateRequired
      if (
        draft.startDate &&
        draft.endDate &&
        draft.endDate < draft.startDate
      ) {
        next.endDate = labels.form.dateOrder
      }
    } else {
      if (!draft.startDate || !draft.startTime) {
        next.startTime = labels.form.startRequired
      }
      if (!draft.endDate || !draft.endTime) {
        next.endTime = labels.form.endRequired
      }
      if (
        !next.startTime &&
        !next.endTime &&
        new Date(`${draft.endDate}T${draft.endTime}`).getTime() <=
          new Date(`${draft.startDate}T${draft.startTime}`).getTime()
      ) {
        next.endTime = labels.form.timeOrder
      }
    }
    if (draft.kind === "visit" && !draft.guestName.trim()) {
      next.guestName = labels.form.guestRequired
    }
    return next
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setConflict(null)
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }
    const nextConflict = onSubmit(draft)
    if (nextConflict) {
      setConflict(nextConflict)
      return
    }
    onSaved?.()
  }

  const conflictAlert = conflict ? (
    <Alert variant="destructive" role="alert">
      <AlertTitle>{labels.form.conflictTitle}</AlertTitle>
      <AlertDescription>
        {formatLabel(labels.form.conflictBody, {
          title: conflict.title,
          time: conflictTime(conflict),
        })}
      </AlertDescription>
    </Alert>
  ) : null

  const kindField = (
    <Field>
      <FieldLabel htmlFor={fieldId("kind")}>{labels.form.kind}</FieldLabel>
      <Select
        value={draft.kind}
        onValueChange={(value) => {
          if (value !== null) update("kind", value as CalendarKind)
        }}
        items={CALENDAR_KINDS.map((value) => ({
          value,
          label: calendarKindLabel(value, labels),
        }))}
      >
        <SelectTrigger id={fieldId("kind")} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {CALENDAR_KINDS.map((value) => (
            <SelectItem key={value} value={value}>
              {calendarKindLabel(value, labels)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )

  const allDayField = (className?: string) => (
    <Field orientation="horizontal" className={className}>
      <Checkbox
        id={fieldId("allDay")}
        checked={draft.allDay}
        onCheckedChange={(checked) => update("allDay", checked === true)}
      />
      <FieldLabel htmlFor={fieldId("allDay")}>{labels.form.allDay}</FieldLabel>
    </Field>
  )

  const titleField = (variant: "labeled" | "draft") => (
    <EntryTitleField
      id={fieldId("title")}
      labels={labels.form}
      value={draft.title}
      error={errors.title}
      variant={variant}
      onChange={(value) => update("title", value)}
    />
  )

  const gridClassName = dialogLayout
    ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
    : "grid grid-cols-1 gap-6 sm:grid-cols-2"

  if (dialogLayout) {
    return (
      <form
        className="flex min-h-0 flex-1 flex-col"
        onSubmit={handleSubmit}
      >
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 pt-5 pb-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-start gap-2">
              {titleField("draft")}
              <DialogClose
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    aria-label={labels.common.close}
                  />
                }
              >
                <XIcon />
              </DialogClose>
            </div>
            <MarkdownEditor
              value={draft.note}
              ariaLabel={labels.form.note}
              placeholder={labels.form.notePlaceholder}
              minHeightClassName="min-h-28"
              dragHandle={false}
              onChange={(value) => update("note", value)}
            />
          </div>
          {conflictAlert}
          <EntryWhenFields
            fieldId={fieldId}
            labels={labels.form}
            draft={draft}
            errors={errors}
            update={update}
          />
          <EntryOptionFields
            fieldId={fieldId}
            labels={labels}
            calendar={calendar}
            draft={draft}
            errors={errors}
            update={update}
          />
        </div>
        <EntryFormFooter
          layout={layout}
          labels={labels.common}
          onCancel={onCancel}
        />
      </form>
    )
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
      {conflictAlert}
      <FieldGroup>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {kindField}
          {titleField("labeled")}
        </div>
        {allDayField()}

        {draft.allDay ? (
          <div className={gridClassName}>
            <Field data-invalid={Boolean(errors.startDate)}>
              <FieldLabel htmlFor={fieldId("startDate")}>
                {labels.form.start}
              </FieldLabel>
              <Input
                id={fieldId("startDate")}
                type="date"
                value={draft.startDate}
                aria-invalid={Boolean(errors.startDate)}
                onChange={(event) => update("startDate", event.target.value)}
              />
              {errors.startDate && (
                <FieldError errors={[{ message: errors.startDate }]} />
              )}
            </Field>
            <Field data-invalid={Boolean(errors.endDate)}>
              <FieldLabel htmlFor={fieldId("endDate")}>
                {labels.form.end}
              </FieldLabel>
              <Input
                id={fieldId("endDate")}
                type="date"
                value={draft.endDate}
                aria-invalid={Boolean(errors.endDate)}
                onChange={(event) => update("endDate", event.target.value)}
              />
              {errors.endDate && (
                <FieldError errors={[{ message: errors.endDate }]} />
              )}
            </Field>
          </div>
        ) : (
          <div className={gridClassName}>
            <Field>
              <FieldLabel htmlFor={fieldId("startDate")}>
                {labels.form.start}
              </FieldLabel>
              <Input
                id={fieldId("startDate")}
                type="date"
                value={draft.startDate}
                onChange={(event) => update("startDate", event.target.value)}
              />
            </Field>
            <Field data-invalid={Boolean(errors.startTime)}>
              <FieldLabel htmlFor={fieldId("startTime")}>
                {labels.form.startTime}
              </FieldLabel>
              <Input
                id={fieldId("startTime")}
                type="time"
                value={draft.startTime}
                aria-invalid={Boolean(errors.startTime)}
                onChange={(event) => update("startTime", event.target.value)}
              />
              {errors.startTime && (
                <FieldError errors={[{ message: errors.startTime }]} />
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor={fieldId("endDate")}>
                {labels.form.end}
              </FieldLabel>
              <Input
                id={fieldId("endDate")}
                type="date"
                value={draft.endDate}
                onChange={(event) => update("endDate", event.target.value)}
              />
            </Field>
            <Field data-invalid={Boolean(errors.endTime)}>
              <FieldLabel htmlFor={fieldId("endTime")}>
                {labels.form.endTime}
              </FieldLabel>
              <Input
                id={fieldId("endTime")}
                type="time"
                value={draft.endTime}
                aria-invalid={Boolean(errors.endTime)}
                onChange={(event) => update("endTime", event.target.value)}
              />
              {errors.endTime && (
                <FieldError errors={[{ message: errors.endTime }]} />
              )}
            </Field>
          </div>
        )}

        <div className={gridClassName}>
          <Field>
            <FieldLabel htmlFor={fieldId("room")}>
              {labels.form.room}
            </FieldLabel>
            <Select
              value={draft.roomId ?? NO_ROOM}
              onValueChange={(value) => {
                if (value !== null) {
                  update("roomId", value === NO_ROOM ? null : value)
                }
              }}
              items={[
                { value: NO_ROOM, label: labels.form.noRoom },
                ...calendar.rooms.map((room) => ({
                  value: room.id,
                  label: `${room.name} · ${room.branchName}`,
                })),
              ]}
            >
              <SelectTrigger id={fieldId("room")} className="w-full">
                <SelectValue placeholder={labels.form.noRoom} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NO_ROOM}>{labels.form.noRoom}</SelectItem>
                {calendar.rooms.map((room) => (
                  <SelectItem key={room.id} value={room.id}>
                    {room.name} · {room.branchName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor={fieldId("location")}>
              {labels.form.location}
            </FieldLabel>
            <Input
              id={fieldId("location")}
              value={draft.location}
              placeholder={labels.form.locationPlaceholder}
              onChange={(event) => update("location", event.target.value)}
            />
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor={fieldId("department")}>
            {labels.form.department}
          </FieldLabel>
          <Select
            value={draft.departmentId ?? NO_DEPARTMENT}
            onValueChange={(value) => {
              if (value !== null) {
                update(
                  "departmentId",
                  value === NO_DEPARTMENT ? null : value,
                )
              }
            }}
            items={[
              { value: NO_DEPARTMENT, label: labels.form.noDepartment },
              ...calendar.departments.map((department) => ({
                value: department.id,
                label: department.name,
              })),
            ]}
          >
            <SelectTrigger id={fieldId("department")} className="w-full">
              <SelectValue placeholder={labels.form.noDepartment} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={NO_DEPARTMENT}>
                {labels.form.noDepartment}
              </SelectItem>
              {calendar.departments.map((department) => (
                <SelectItem key={department.id} value={department.id}>
                  {department.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        {draft.kind === "visit" && (
          <div className={gridClassName}>
            <Field data-invalid={Boolean(errors.guestName)}>
              <FieldLabel htmlFor={fieldId("guestName")}>
                {labels.form.guestName}{" "}
                <span className="text-destructive">*</span>
              </FieldLabel>
              <Input
                id={fieldId("guestName")}
                value={draft.guestName}
                aria-invalid={Boolean(errors.guestName)}
                onChange={(event) => update("guestName", event.target.value)}
              />
              {errors.guestName && (
                <FieldError errors={[{ message: errors.guestName }]} />
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor={fieldId("guestOrg")}>
                {labels.form.guestOrg}
              </FieldLabel>
              <Input
                id={fieldId("guestOrg")}
                value={draft.guestOrg}
                onChange={(event) => update("guestOrg", event.target.value)}
              />
            </Field>
          </div>
        )}

        {draft.kind === "event" && (
          <Field>
            <FieldLabel htmlFor={fieldId("project")}>
              {labels.form.project}
            </FieldLabel>
            <Select
              value={draft.projectId ?? NO_PROJECT}
              onValueChange={(value) => {
                if (value !== null) {
                  update("projectId", value === NO_PROJECT ? null : value)
                }
              }}
              items={[
                { value: NO_PROJECT, label: labels.form.noProject },
                ...calendar.projects.map((project) => ({
                  value: project.id,
                  label: project.key
                    ? `${project.key} · ${project.name}`
                    : project.name,
                })),
              ]}
            >
              <SelectTrigger id={fieldId("project")} className="w-full">
                <SelectValue placeholder={labels.form.noProject} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NO_PROJECT}>
                  {labels.form.noProject}
                </SelectItem>
                {calendar.projects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.key} · {project.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        )}

        <Field>
          <FieldLabel htmlFor={fieldId("attendees")}>
            {labels.form.attendees}
          </FieldLabel>
          <div>
            <Popover
              open={attendeeOpen}
              onOpenChange={(open) => {
                setAttendeeOpen(open)
                if (!open) setAttendeeQuery("")
              }}
            >
              <PopoverTrigger
                render={
                  <Button
                    id={fieldId("attendees")}
                    type="button"
                    variant="outline"
                    className="w-full justify-start"
                  />
                }
              >
                <PlusIcon />
                {labels.form.addAttendee}
              </PopoverTrigger>
              <PopoverContent align="start">
                <Input
                  aria-label={labels.form.searchPeople}
                  placeholder={labels.form.searchPeople}
                  value={attendeeQuery}
                  onChange={(event) => setAttendeeQuery(event.target.value)}
                />
                <div className="flex max-h-56 flex-col overflow-y-auto">
                  {attendeeOptions.length === 0 ? (
                    <p className="py-2 text-center text-muted-foreground">
                      {labels.form.noPeople}
                    </p>
                  ) : (
                    attendeeOptions.map((person) => (
                      <Button
                        key={person.id}
                        type="button"
                        variant="ghost"
                        className="justify-start gap-2"
                        onClick={() => {
                          update("attendeeIds", [
                            ...draft.attendeeIds,
                            person.id,
                          ])
                          setAttendeeOpen(false)
                          setAttendeeQuery("")
                        }}
                      >
                        <PersonAvatar person={person} />
                        <span className="truncate">{person.name}</span>
                      </Button>
                    ))
                  )}
                </div>
              </PopoverContent>
            </Popover>
            {selectedAttendees.length > 0 && (
              <ul className="mt-2 flex flex-col gap-1">
                {selectedAttendees.map((person) => (
                  <li key={person.id} className="flex items-center gap-2 text-sm">
                    <PersonAvatar person={person} className="size-4" />
                    <span className="truncate">{person.name}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      aria-label={formatLabel(labels.form.removeAttendee, {
                        name: person.name,
                      })}
                      onClick={() =>
                        update(
                          "attendeeIds",
                          draft.attendeeIds.filter(
                            (personId) => personId !== person.id,
                          ),
                        )
                      }
                    >
                      <XIcon />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Field>

        <Field>
          <FieldLabel>{labels.form.note}</FieldLabel>
          <MarkdownEditor
            value={draft.note}
            ariaLabel={labels.form.note}
            placeholder={labels.form.notePlaceholder}
            minHeightClassName="min-h-28"
            dragHandle={false}
            onChange={(value) => update("note", value)}
          />
        </Field>
      </FieldGroup>
      <EntryFormFooter
        layout={layout}
        labels={labels.common}
        onCancel={onCancel}
      />
    </form>
  )
}
