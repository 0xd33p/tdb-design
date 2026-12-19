import { addDays, differenceInCalendarDays, startOfDay } from "date-fns"

export const UPCOMING_DAYS = 3

export interface UpcomingWindow {
  from: Date
  to: Date
}

export const upcomingWindow = (now: Date): UpcomingWindow => {
  const from = startOfDay(now)
  return { from, to: addDays(from, UPCOMING_DAYS) }
}

export const entryDayOffset = (entryStart: Date, today: Date): 0 | 1 | 2 => {
  const offset = differenceInCalendarDays(
    startOfDay(entryStart),
    startOfDay(today),
  )
  return Math.min(Math.max(offset, 0), UPCOMING_DAYS - 1) as 0 | 1 | 2
}
