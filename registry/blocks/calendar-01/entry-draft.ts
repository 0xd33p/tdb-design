import { addDays, format } from "date-fns"

import { DATE_KEY } from "./calendar-grid"
import type { RoomSlot } from "./room-board-utils"
import type { CalendarEntry, CalendarKind } from "./schema"

export type CalendarEntryDraft = {
  kind: CalendarKind
  title: string
  allDay: boolean
  startDate: string
  endDate: string
  startTime: string
  endTime: string
  roomId: string | null
  location: string
  departmentId: string | null
  guestName: string
  guestOrg: string
  projectId: string | null
  note: string
  attendeeIds: string[]
}

export type EntryConflict = {
  title: string
  startsAt: string
  endsAt: string
  allDay: boolean
}

export function initialDraft(
  entry: CalendarEntry | undefined,
  slot: RoomSlot | undefined,
  referenceDate: Date,
): CalendarEntryDraft {
  if (entry) {
    const startsAt = new Date(entry.startsAt)
    const endsAt = new Date(entry.endsAt)
    const lastMoment = new Date(endsAt.getTime() - 1)
    return {
      kind: entry.kind,
      title: entry.title,
      allDay: entry.allDay,
      startDate: format(startsAt, DATE_KEY),
      endDate: entry.allDay
        ? format(lastMoment, DATE_KEY)
        : format(endsAt, DATE_KEY),
      startTime: format(startsAt, "HH:mm"),
      endTime: format(endsAt, "HH:mm"),
      roomId: entry.roomId ?? null,
      location: entry.location ?? "",
      departmentId: entry.departmentId ?? null,
      guestName: entry.guestName ?? "",
      guestOrg: entry.guestOrg ?? "",
      projectId: entry.projectId ?? null,
      note: entry.note ?? "",
      attendeeIds: (entry.attendees ?? []).map((attendee) => attendee.id),
    }
  }
  const date = slot?.date ?? format(referenceDate, DATE_KEY)
  return {
    kind: "meeting",
    title: "",
    allDay: false,
    startDate: date,
    endDate: date,
    startTime: slot?.startTime ?? "09:00",
    endTime: slot?.endTime ?? "10:00",
    roomId: slot?.roomId ?? null,
    location: "",
    departmentId: null,
    guestName: "",
    guestOrg: "",
    projectId: null,
    note: "",
    attendeeIds: [],
  }
}

export function draftTimes(draft: CalendarEntryDraft) {
  if (draft.allDay) {
    const start = new Date(`${draft.startDate}T00:00:00`)
    const end = addDays(new Date(`${draft.endDate}T00:00:00`), 1)
    return { startsAt: start.toISOString(), endsAt: end.toISOString() }
  }
  return {
    startsAt: new Date(
      `${draft.startDate}T${draft.startTime}`,
    ).toISOString(),
    endsAt: new Date(`${draft.endDate}T${draft.endTime}`).toISOString(),
  }
}

export const conflictTime = (conflict: EntryConflict): string => {
  const startsAt = new Date(conflict.startsAt)
  const endsAt = new Date(conflict.endsAt)
  if (conflict.allDay) {
    return `${format(startsAt, DATE_KEY)} – ${format(new Date(endsAt.getTime() - 1), DATE_KEY)}`
  }
  return `${format(startsAt, "HH:mm d/M")} – ${format(endsAt, "HH:mm d/M")}`
}
