import {
  Building2Icon,
  DoorOpenIcon,
  FolderIcon,
  PlusIcon,
  UsersIcon,
  XIcon,
} from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import { calendarKindLabel, CALENDAR_KIND_STRIPE } from "./calendar-kind"
import type { CalendarEntryDraft } from "./entry-draft"
import { Picker, PickerOption } from "./entry-picker"
import { formatLabel } from "./format-label"
import {
  CALENDAR_KINDS,
  type Calendar01Data,
  type CalendarKind,
  type CalendarLabels,
} from "./schema"

type UpdateDraft = <K extends keyof CalendarEntryDraft>(
  key: K,
  value: CalendarEntryDraft[K],
) => void

interface EntryOptionFieldsProps {
  fieldId: (name: string) => string
  labels: CalendarLabels
  calendar: Calendar01Data["calendar"]
  draft: CalendarEntryDraft
  errors: Record<string, string>
  update: UpdateDraft
}

function kindDot(kind: CalendarKind) {
  return (
    <span
      className={`size-2 shrink-0 rounded-full ${CALENDAR_KIND_STRIPE[kind]}`}
    />
  )
}

export function EntryOptionFields({
  fieldId,
  labels,
  calendar,
  draft,
  errors,
  update,
}: EntryOptionFieldsProps) {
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
  const room = calendar.rooms.find((item) => item.id === draft.roomId)
  const department = calendar.departments.find(
    (item) => item.id === draft.departmentId,
  )
  const project = calendar.projects.find((item) => item.id === draft.projectId)
  const projectLabel = (item: { key?: string; name: string }) =>
    item.key ? `${item.key} · ${item.name}` : item.name

  return (
    <>
      <div className="flex flex-wrap items-center gap-1.5">
        <Picker
          trigger={
            <Button
              type="button"
              variant="outline"
              aria-label={`${labels.form.kind}: ${calendarKindLabel(draft.kind, labels)}`}
            >
              {kindDot(draft.kind)}
              {calendarKindLabel(draft.kind, labels)}
            </Button>
          }
        >
          {(close) => (
            <div className="flex flex-col">
              {CALENDAR_KINDS.map((kind) => (
                <PickerOption
                  key={kind}
                  icon={kindDot(kind)}
                  label={calendarKindLabel(kind, labels)}
                  selected={kind === draft.kind}
                  onSelect={() => {
                    update("kind", kind)
                    close()
                  }}
                />
              ))}
            </div>
          )}
        </Picker>

        <Picker
          width="w-64"
          trigger={
            <Button
              type="button"
              variant="outline"
              aria-label={`${labels.form.room}: ${room?.name ?? labels.form.noRoom}`}
            >
              <DoorOpenIcon className="text-muted-foreground" />
              {room?.name ?? labels.form.noRoom}
            </Button>
          }
        >
          {(close) => (
            <div className="flex flex-col">
              <PickerOption
                label={labels.form.noRoom}
                selected={draft.roomId === null}
                onSelect={() => {
                  update("roomId", null)
                  close()
                }}
              />
              {calendar.rooms.map((item) => (
                <PickerOption
                  key={item.id}
                  label={`${item.name} · ${item.branchName}`}
                  selected={draft.roomId === item.id}
                  onSelect={() => {
                    update("roomId", item.id)
                    close()
                  }}
                />
              ))}
            </div>
          )}
        </Picker>

        <Picker
          width="w-60"
          trigger={
            <Button
              type="button"
              variant="outline"
              aria-label={`${labels.form.department}: ${department?.name ?? labels.form.noDepartment}`}
            >
              <Building2Icon className="text-muted-foreground" />
              {department?.name ?? labels.form.noDepartment}
            </Button>
          }
        >
          {(close) => (
            <div className="flex flex-col">
              <PickerOption
                label={labels.form.noDepartment}
                selected={draft.departmentId === null}
                onSelect={() => {
                  update("departmentId", null)
                  close()
                }}
              />
              {calendar.departments.map((item) => (
                <PickerOption
                  key={item.id}
                  label={item.name}
                  selected={draft.departmentId === item.id}
                  onSelect={() => {
                    update("departmentId", item.id)
                    close()
                  }}
                />
              ))}
            </div>
          )}
        </Picker>

        {draft.kind === "event" && (
          <Picker
            width="w-64"
            trigger={
              <Button
                type="button"
                variant="outline"
                aria-label={`${labels.form.project}: ${project ? projectLabel(project) : labels.form.noProject}`}
              >
                <FolderIcon className="text-muted-foreground" />
                {project ? projectLabel(project) : labels.form.noProject}
              </Button>
            }
          >
            {(close) => (
              <div className="flex flex-col">
                <PickerOption
                  label={labels.form.noProject}
                  selected={draft.projectId === null}
                  onSelect={() => {
                    update("projectId", null)
                    close()
                  }}
                />
                {calendar.projects.map((item) => (
                  <PickerOption
                    key={item.id}
                    label={projectLabel(item)}
                    selected={draft.projectId === item.id}
                    onSelect={() => {
                      update("projectId", item.id)
                      close()
                    }}
                  />
                ))}
              </div>
            )}
          </Picker>
        )}

        <div className="w-full sm:w-56">
          <Input
            aria-label={labels.form.location}
            placeholder={labels.form.locationPlaceholder}
            value={draft.location}
            onChange={(event) => update("location", event.target.value)}
          />
        </div>

        <Picker
          width="w-64"
          onOpenChange={(open) => {
            if (!open) {
              setAttendeeQuery("")
            }
          }}
          trigger={
            <Button
              type="button"
              variant="outline"
              aria-label={
                selectedAttendees.length === 0
                  ? labels.form.attendees
                  : `${labels.form.attendees} (${selectedAttendees.length})`
              }
            >
              {selectedAttendees.length === 0 ? (
                <>
                  <PlusIcon />
                  {labels.form.addAttendee}
                </>
              ) : (
                <>
                  <UsersIcon />
                  {labels.form.attendees}
                </>
              )}
            </Button>
          }
        >
          {(close) => (
            <>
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
                      aria-label={person.name}
                      onClick={() => {
                        update("attendeeIds", [
                          ...draft.attendeeIds,
                          person.id,
                        ])
                        setAttendeeQuery("")
                        close()
                      }}
                    >
                      <PersonAvatar person={person} />
                      <span className="truncate">{person.name}</span>
                    </Button>
                  ))
                )}
              </div>
            </>
          )}
        </Picker>
      </div>

      {selectedAttendees.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {selectedAttendees.map((person) => (
            <li key={person.id} className="flex items-center gap-1 text-sm">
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
                    draft.attendeeIds.filter((personId) => personId !== person.id),
                  )
                }
              >
                <XIcon />
              </Button>
            </li>
          ))}
        </ul>
      )}

      {draft.kind === "visit" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field
            data-invalid={Boolean(errors.guestName)}
            className="gap-1.5"
          >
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
          <Field className="gap-1.5">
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
    </>
  )
}
