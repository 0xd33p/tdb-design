import {
  addDays,
  addMonths,
  addWeeks,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  parse,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns"

export type CalendarMode = "week" | "month" | "rooms"

export const DATE_KEY = "yyyy-MM-dd"

const MONDAY = 1

export interface CalendarDay {
  key: string
  date: Date
  inMonth: boolean
}

export interface CalendarRange {
  days: CalendarDay[]
  from: Date
  to: Date
}

export const parseDay = (value: string | undefined, today: Date): Date => {
  if (value) {
    const parsed = parse(value, DATE_KEY, new Date())
    if (!Number.isNaN(parsed.getTime())) return startOfDay(parsed)
  }
  return startOfDay(today)
}

const buildDays = (first: Date, last: Date, anchor: Date): CalendarDay[] => {
  const days: CalendarDay[] = []
  for (let day = first; day <= last; day = addDays(day, 1)) {
    days.push({
      key: format(day, DATE_KEY),
      date: day,
      inMonth: isSameMonth(day, anchor),
    })
  }
  return days
}

export const calendarRange = (
  mode: CalendarMode,
  anchor: Date,
): CalendarRange => {
  if (mode === "rooms") {
    const day = startOfDay(anchor)
    return {
      days: [{ key: format(day, DATE_KEY), date: day, inMonth: true }],
      from: day,
      to: addDays(day, 1),
    }
  }
  if (mode === "week") {
    const first = startOfWeek(anchor, { weekStartsOn: MONDAY })
    const last = addDays(first, 6)
    return {
      days: buildDays(first, last, anchor),
      from: first,
      to: addDays(last, 1),
    }
  }
  const first = startOfWeek(startOfMonth(anchor), { weekStartsOn: MONDAY })
  const last = endOfWeek(endOfMonth(anchor), { weekStartsOn: MONDAY })
  return {
    days: buildDays(first, last, anchor),
    from: first,
    to: addDays(last, 1),
  }
}

const shift = (anchor: Date, mode: CalendarMode, direction: 1 | -1) => {
  if (mode === "rooms") return addDays(anchor, direction)
  if (mode === "week") return addWeeks(anchor, direction)
  return addMonths(anchor, direction)
}

export const shiftDate = (
  anchor: Date,
  mode: CalendarMode,
  direction: 1 | -1,
): string => format(shift(anchor, mode, direction), DATE_KEY)
