import { formatProjectDate, parseProjectDate } from "../project-utils"
import type { Project } from "../schema"

const DAY_MS = 86_400_000

const monthFormatter = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
})

export type TimelineMilestone = {
  id: string
  name: string
  date: Date
}

export type TimelineProjectSpan = {
  project: Project
  barStart: Date | null
  barEnd: Date | null
  pointDate: Date | null
  milestones: TimelineMilestone[]
}

export type TimelineMonth = {
  key: string
  label: string
  days: number
}

export type TimelineRange = {
  start: Date
  end: Date
  months: TimelineMonth[]
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function startOfMonth(date: Date) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1))
}

function addMonths(date: Date, amount: number) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + amount, 1))
}

function parseTimelineDate(value?: string | null) {
  const parsed = parseProjectDate(value)
  if (!parsed) {
    return null
  }
  return new Date(
    Date.UTC(parsed.getFullYear(), parsed.getMonth(), parsed.getDate()),
  )
}

export function timelineSpanForProject(project: Project): TimelineProjectSpan {
  const milestones = (project.milestones ?? [])
    .map((milestone) => {
      const date = parseTimelineDate(milestone.targetDate)
      return date
        ? { id: milestone.id, name: milestone.name, date }
        : null
    })
    .filter((milestone): milestone is TimelineMilestone => milestone !== null)
    .sort((a, b) => a.date.getTime() - b.date.getTime())

  let start = parseTimelineDate(project.startDate)
  let end = parseTimelineDate(project.targetDate)
  const firstMilestone = milestones[0]
  const lastMilestone = milestones[milestones.length - 1]

  if (!start && firstMilestone) {
    start =
      end && firstMilestone.date.getTime() > end.getTime()
        ? end
        : firstMilestone.date
  }
  if (!end) {
    if (lastMilestone) {
      end =
        start && lastMilestone.date.getTime() < start.getTime()
          ? start
          : lastMilestone.date
    } else if (start) {
      end = start
    }
  }

  if (start && end && start.getTime() < end.getTime()) {
    return {
      project,
      barStart: start,
      barEnd: end,
      pointDate: null,
      milestones,
    }
  }
  return {
    project,
    barStart: null,
    barEnd: null,
    pointDate: end ?? start ?? null,
    milestones,
  }
}

export function timelineRange(
  spans: TimelineProjectSpan[],
): TimelineRange | null {
  const dates: Date[] = []
  for (const span of spans) {
    if (span.barStart) {
      dates.push(span.barStart)
    }
    if (span.barEnd) {
      dates.push(span.barEnd)
    }
    if (span.pointDate) {
      dates.push(span.pointDate)
    }
    for (const milestone of span.milestones) {
      dates.push(milestone.date)
    }
  }
  if (dates.length === 0) {
    return null
  }
  const first = dates.reduce((min, date) =>
    date.getTime() < min.getTime() ? date : min,
  )
  const last = dates.reduce((max, date) =>
    date.getTime() > max.getTime() ? date : max,
  )
  const start = startOfMonth(first)
  const end = addMonths(startOfMonth(last), 1)
  const months: TimelineMonth[] = []
  let cursor = start
  while (cursor.getTime() < end.getTime()) {
    const next = addMonths(cursor, 1)
    months.push({
      key: `${cursor.getUTCFullYear()}-${String(cursor.getUTCMonth() + 1).padStart(2, "0")}`,
      label: monthFormatter.format(cursor),
      days: Math.round((next.getTime() - cursor.getTime()) / DAY_MS),
    })
    cursor = next
  }
  return {
    start,
    end,
    months,
  }
}

export function timelineDatePercent(date: Date, range: TimelineRange) {
  const ratio =
    (date.getTime() - range.start.getTime()) /
    (range.end.getTime() - range.start.getTime())
  return clamp(ratio, 0, 1) * 100
}

export function timelineTodayPercent(range: TimelineRange) {
  const now = new Date()
  const today = new Date(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()),
  )
  if (
    today.getTime() < range.start.getTime() ||
    today.getTime() >= range.end.getTime()
  ) {
    return null
  }
  return timelineDatePercent(today, range)
}

export function formatTimelineDate(date: Date) {
  return formatProjectDate(date, { year: true, timeZone: "UTC" })
}
