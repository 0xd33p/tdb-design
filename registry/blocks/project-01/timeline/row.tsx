import {
  ProjectIcon,
  StatusIcon,
} from "@/registry/components/issue-metadata/issue-icons"
import { optionLabel } from "@/registry/components/issue-metadata/menu/option-label"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import { HealthIcon } from "../project-shared"
import { projectProgress } from "../project-utils"
import type { Project } from "../schema"
import { TimelineGrid } from "./grid"
import {
  formatTimelineDate,
  timelineDatePercent,
  type TimelineProjectSpan,
  type TimelineRange,
} from "./range"

type TimelineRowProps = {
  span: TimelineProjectSpan
  range: TimelineRange | null
  todayPercent: number | null
  statuses: IssueOption[]
  healthOptions: IssueOption[]
  people: IssuePerson[]
  onProjectOpen?: (project: Project) => void
}

export function TimelineRow({
  span,
  range,
  todayPercent,
  statuses,
  healthOptions,
  people,
  onProjectOpen,
}: TimelineRowProps) {
  const { project, barStart, barEnd, pointDate, milestones } = span
  const { total, completed, percent } = projectProgress(project.issues)
  const lead = people.find((person) => person.id === project.lead)
  const statusLabel = optionLabel(statuses, project.status, project.status)
  const startLabel = barStart ? formatTimelineDate(barStart) : null
  const endLabel = barEnd ? formatTimelineDate(barEnd) : null
  const pointLabel = pointDate ? formatTimelineDate(pointDate) : null
  const barLeft = range && barStart ? timelineDatePercent(barStart, range) : 0
  const barRight = range && barEnd ? timelineDatePercent(barEnd, range) : 0
  const barWidth = Math.max(barRight - barLeft, 0)
  const pointLeft =
    range && pointDate ? timelineDatePercent(pointDate, range) : 0

  return (
    <li
      data-slot="project-timeline-row"
      className="group/row flex border-b border-border last:border-b-0"
    >
      <div className="sticky left-0 z-10 flex w-44 shrink-0 items-center gap-1.5 border-r border-border bg-card px-3 py-2 group-hover/row:bg-muted sm:w-60">
        <span className="flex size-4 shrink-0 items-center justify-center">
          <HealthIcon value={project.health} />
          <span className="sr-only">
            {optionLabel(healthOptions, project.health, project.health)}
          </span>
        </span>
        <span className="flex size-4 shrink-0 items-center justify-center [&_svg]:size-3.5">
          <ProjectIcon highlighted />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          {onProjectOpen ? (
            <button
              type="button"
              className="truncate rounded-sm text-left text-[13px] leading-tight font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/30"
              onClick={() => onProjectOpen(project)}
            >
              {project.name}
            </button>
          ) : (
            <span className="truncate text-[13px] leading-tight font-medium">
              {project.name}
            </span>
          )}
          <span className="flex items-center gap-1 truncate text-[11px] leading-tight text-foreground/70">
            <span className="flex size-3 shrink-0 items-center justify-center [&_svg]:size-3">
              <StatusIcon value={project.status} />
            </span>
            <span className="truncate">{statusLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0 tabular-nums">{percent}%</span>
          </span>
        </span>
        {lead ? (
          <PersonAvatar person={lead} className="size-5 shrink-0" />
        ) : (
          <span className="size-5 shrink-0" aria-hidden="true" />
        )}
      </div>
      <div className="relative min-w-[560px] flex-1 px-3 sm:min-w-[640px]">
        <div className="relative flex h-12 items-center">
          {range ? (
            <>
              <TimelineGrid range={range} todayPercent={todayPercent} />
              {barStart && barEnd ? (
                <button
                  type="button"
                  data-slot="project-timeline-bar"
                  aria-label={`${project.name} timeline, ${startLabel} to ${endLabel}, ${percent}% complete`}
                  title={`${startLabel} to ${endLabel}`}
                  style={{
                    left: `${barLeft}%`,
                    width: `${barWidth}%`,
                  }}
                  className="absolute top-1/2 z-[2] flex h-6 min-w-1.5 -translate-y-1/2 cursor-pointer items-center overflow-hidden rounded-md border border-primary/35 bg-primary/15 text-left outline-none transition-colors hover:bg-primary/25 focus-visible:ring-2 focus-visible:ring-ring/40"
                  onClick={() => onProjectOpen?.(project)}
                >
                  <span
                    aria-hidden="true"
                    style={{ width: `${percent}%` }}
                    className="h-full bg-primary/30"
                  />
                </button>
              ) : null}
              {pointDate ? (
                <button
                  type="button"
                  data-slot="project-timeline-point"
                  aria-label={`${project.name}, ${pointLabel}`}
                  title={pointLabel ?? undefined}
                  style={{ left: `${pointLeft}%` }}
                  className="absolute top-1/2 z-[3] flex size-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                  onClick={() => onProjectOpen?.(project)}
                >
                  <span
                    aria-hidden="true"
                    className="size-2.5 rotate-45 rounded-[2px] border border-primary bg-card"
                  />
                </button>
              ) : null}
              {milestones.map((milestone) => (
                <span
                  key={milestone.id}
                  aria-hidden="true"
                  data-slot="project-timeline-milestone"
                  style={{
                    left: `${timelineDatePercent(milestone.date, range)}%`,
                  }}
                  className="pointer-events-none absolute top-1/2 z-[4] size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[1px] border border-background bg-primary shadow-xs"
                />
              ))}
              {!barStart && !pointDate && milestones.length === 0 ? (
                <span className="relative text-xs text-foreground/70">
                  No dates
                </span>
              ) : null}
            </>
          ) : (
            <span className="text-xs text-foreground/70">No dates</span>
          )}
        </div>
        <span className="sr-only">
          {barStart && barEnd && startLabel && endLabel
            ? `${project.name} from ${startLabel} to ${endLabel}. `
            : pointDate && pointLabel
              ? `${project.name} on ${pointLabel}. `
              : `${project.name} has no dates. `}
          {completed} of {total} issues complete.
          {milestones.length > 0
            ? ` Milestones: ${milestones
                .map(
                  (milestone) =>
                    `${milestone.name} on ${formatTimelineDate(milestone.date)}`,
                )
                .join(", ")}.`
            : null}
        </span>
      </div>
    </li>
  )
}
