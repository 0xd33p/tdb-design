import { addHours, differenceInMinutes, startOfDay } from "date-fns"

import type { CalendarEntry } from "./schema"

export const ROOM_BOARD_START_HOUR = 7
export const ROOM_BOARD_END_HOUR = 19
export const ROOM_BOARD_HOURS = Array.from(
  { length: ROOM_BOARD_END_HOUR - ROOM_BOARD_START_HOUR },
  (_, index) => ROOM_BOARD_START_HOUR + index,
)
export const ROOM_BOARD_MINUTES =
  (ROOM_BOARD_END_HOUR - ROOM_BOARD_START_HOUR) * 60

export const hourLabel = (hour: number) =>
  `${String(hour).padStart(2, "0")}:00`

export interface RoomBoardSegment {
  entry: CalendarEntry
  startMinute: number
  endMinute: number
  left: number
  width: number
}

export interface RoomSlot {
  roomId: string
  date: string
  startTime: string
  endTime: string
}

const visibleOverlap = (entry: CalendarEntry, day: Date) => {
  const dayStart = startOfDay(day)
  const visibleStart = addHours(dayStart, ROOM_BOARD_START_HOUR)
  const visibleEnd = addHours(dayStart, ROOM_BOARD_END_HOUR)
  const start = new Date(
    Math.max(visibleStart.getTime(), new Date(entry.startsAt).getTime()),
  )
  const end = new Date(
    Math.min(visibleEnd.getTime(), new Date(entry.endsAt).getTime()),
  )
  if (end <= start) return null
  const startMinute = differenceInMinutes(start, visibleStart)
  const duration = differenceInMinutes(end, start)
  return {
    startMinute,
    endMinute: startMinute + duration,
    left: (startMinute / ROOM_BOARD_MINUTES) * 100,
    width: (duration / ROOM_BOARD_MINUTES) * 100,
  }
}

export const roomAllDayEntry = (
  entries: CalendarEntry[],
  roomId: string,
): CalendarEntry | undefined =>
  entries.find((entry) => entry.roomId === roomId && entry.allDay)

export const roomTimedSegments = (
  entries: CalendarEntry[],
  roomId: string,
  day: Date,
): RoomBoardSegment[] =>
  entries.flatMap((entry) => {
    if (entry.roomId !== roomId || entry.allDay) return []
    const overlap = visibleOverlap(entry, day)
    if (!overlap) return []
    return [{ entry, ...overlap }]
  })

export const roomBusyHours = (segments: RoomBoardSegment[]): Set<number> =>
  new Set(
    ROOM_BOARD_HOURS.filter((hour) =>
      segments.some((segment) => {
        const hourStart = (hour - ROOM_BOARD_START_HOUR) * 60
        return (
          segment.startMinute < hourStart + 60 && segment.endMinute > hourStart
        )
      }),
    ),
  )
