export function addDays(date: Date, days: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

export function formatDueDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date)
}

export function formatRelativeDueDate(date: Date, today = new Date()) {
  const startOfDay = (value: Date) =>
    new Date(value.getFullYear(), value.getMonth(), value.getDate()).getTime()
  const dayDifference = Math.round(
    (startOfDay(date) - startOfDay(today)) / 86_400_000,
  )
  if (dayDifference === -1) {
    return "Yesterday"
  }
  if (dayDifference === 0) {
    return "Today"
  }
  if (dayDifference === 1) {
    return "Tomorrow"
  }
  return formatDueDate(date)
}
