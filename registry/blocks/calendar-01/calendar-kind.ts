import type { CalendarKind, CalendarLabels } from "./schema"

export const calendarKindLabel = (
  kind: CalendarKind,
  labels: CalendarLabels,
) => labels.kind[kind]

export const CALENDAR_KIND_BAR: Record<CalendarKind, string> = {
  meeting: "border border-(--violet-5)/50 bg-(--violet-5)/10",
  visit: "border border-warning/50 bg-warning/10",
  event: "border border-(--blue-5)/50 bg-(--blue-5)/10",
}

export const CALENDAR_KIND_BLOCK: Record<CalendarKind, string> = {
  meeting: "border border-(--violet-5)/50 bg-(--violet-5)/15",
  visit: "border border-warning/50 bg-warning/15",
  event: "border border-(--blue-5)/50 bg-(--blue-5)/15",
}

export const CALENDAR_KIND_STRIPE: Record<CalendarKind, string> = {
  meeting: "bg-(--violet-5)",
  visit: "bg-warning",
  event: "bg-(--blue-5)",
}

export const CALENDAR_KIND_SOLID: Record<CalendarKind, string> = {
  meeting: "bg-(--violet-5) text-danger-foreground",
  visit: "bg-warning text-danger-foreground",
  event: "bg-(--blue-5) text-danger-foreground",
}
