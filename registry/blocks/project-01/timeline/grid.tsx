import type { TimelineRange } from "./range"

type TimelineGridProps = {
  range: TimelineRange
  todayPercent?: number | null
}

export function TimelineGrid({
  range,
  todayPercent = null,
}: TimelineGridProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex"
      >
        {range.months.map((month) => (
          <span
            key={month.key}
            style={{ flexGrow: month.days, flexBasis: 0 }}
            className="border-l border-border/50 first:border-l-0"
          />
        ))}
      </div>
      {todayPercent !== null ? (
        <span
          aria-hidden="true"
          data-slot="project-timeline-today"
          style={{ left: `${todayPercent}%` }}
          className="pointer-events-none absolute inset-y-0 w-px bg-primary/50"
        />
      ) : null}
    </>
  )
}
