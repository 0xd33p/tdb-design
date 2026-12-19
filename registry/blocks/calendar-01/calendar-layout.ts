import { addDays, differenceInMinutes, startOfDay } from "date-fns"

import type { CalendarEntry } from "./schema"

export interface DaySegment {
  entry: CalendarEntry
  startMinute: number
  endMinute: number
  lane: number
  lanes: number
}

const boundedOverlap = (entry: CalendarEntry, day: Date) => {
  const dayStart = startOfDay(day)
  const dayEnd = addDays(dayStart, 1)
  const startsAt = new Date(entry.startsAt)
  const endsAt = new Date(entry.endsAt)
  const start = new Date(Math.max(dayStart.getTime(), startsAt.getTime()))
  const end = new Date(Math.min(dayEnd.getTime(), endsAt.getTime()))
  if (end <= start) return null
  return {
    startMinute: differenceInMinutes(start, dayStart),
    endMinute: differenceInMinutes(end, dayStart),
  }
}

export const entriesForDay = (
  entries: CalendarEntry[],
  day: Date,
): CalendarEntry[] =>
  entries
    .filter((entry) => boundedOverlap(entry, day) !== null)
    .sort((left, right) => {
      if (left.allDay !== right.allDay) return left.allDay ? -1 : 1
      return left.startsAt.localeCompare(right.startsAt)
    })

export const allDayForDay = (
  entries: CalendarEntry[],
  day: Date,
): CalendarEntry[] =>
  entriesForDay(entries, day).filter((entry) => entry.allDay)

interface LaneSegment {
  startMinute: number
  endMinute: number
  lane: number
  lanes: number
}

export const assignLanes = <T extends LaneSegment>(segments: T[]): T[] => {
  let cluster: T[] = []
  let clusterEnd = -1

  const flush = () => {
    const laneEnds: number[] = []
    for (const segment of cluster) {
      let lane = laneEnds.findIndex((end) => end <= segment.startMinute)
      if (lane === -1) {
        lane = laneEnds.length
        laneEnds.push(segment.endMinute)
      } else {
        laneEnds[lane] = segment.endMinute
      }
      segment.lane = lane
    }
    for (const segment of cluster) segment.lanes = laneEnds.length
    cluster = []
  }

  for (const segment of segments) {
    if (cluster.length > 0 && segment.startMinute >= clusterEnd) flush()
    cluster.push(segment)
    clusterEnd = Math.max(clusterEnd, segment.endMinute)
  }
  flush()
  return segments
}

export const timedSegmentsForDay = (
  entries: CalendarEntry[],
  day: Date,
): DaySegment[] => {
  const segments = entries.flatMap((entry) => {
    if (entry.allDay) return []
    const overlap = boundedOverlap(entry, day)
    if (!overlap) return []
    return [{ entry, ...overlap, lane: 0, lanes: 1 }]
  })
  segments.sort(
    (left, right) =>
      left.startMinute - right.startMinute || left.endMinute - right.endMinute,
  )
  return assignLanes(segments)
}
