"use client"

import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import type { Project } from "../schema"
import { TimelineGrid } from "./grid"
import { TimelineRow } from "./row"
import {
  timelineRange,
  timelineSpanForProject,
  timelineTodayPercent,
} from "./range"

type ProjectTimelineProps = {
  projects: Project[]
  statuses: IssueOption[]
  healthOptions: IssueOption[]
  people?: IssuePerson[]
  onProjectOpen?: (project: Project) => void
}

export function ProjectTimeline({
  projects,
  statuses,
  healthOptions,
  people = [],
  onProjectOpen,
}: ProjectTimelineProps) {
  if (projects.length === 0) {
    return (
      <div
        data-slot="project-timeline"
        className="flex h-24 items-center justify-center rounded-xl border border-dashed border-border text-xs text-muted-foreground"
      >
        No projects
      </div>
    )
  }

  const spans = projects.map(timelineSpanForProject)
  const range = timelineRange(spans)
  const todayPercent = range ? timelineTodayPercent(range) : null

  return (
    <section
      data-slot="project-timeline"
      aria-label="Projects timeline"
      className="min-w-0"
    >
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <div className="w-full min-w-[736px] sm:min-w-[880px]">
          <div
            data-slot="project-timeline-header"
            className="flex border-b border-border bg-muted"
          >
            <div className="sticky left-0 z-20 flex h-9 w-44 shrink-0 items-center border-r border-border bg-muted px-3 text-xs font-medium text-foreground/70 sm:w-60">
              Project
            </div>
            <div className="min-w-[560px] flex-1 px-3 sm:min-w-[640px]">
              {range ? (
                <div className="relative flex h-9 items-center">
                  <TimelineGrid range={range} todayPercent={todayPercent} />
                  {range.months.map((month) => (
                    <span
                      key={month.key}
                      style={{ flexGrow: month.days, flexBasis: 0 }}
                      className="relative truncate px-2 text-[11px] font-medium text-foreground/70"
                    >
                      {month.label}
                    </span>
                  ))}
                  {todayPercent !== null ? (
                    <span className="sr-only">Today</span>
                  ) : null}
                </div>
              ) : (
                <div className="flex h-9 items-center text-xs text-foreground/70">
                  No scheduled dates
                </div>
              )}
            </div>
          </div>
          <ul className="flex flex-col">
            {spans.map((span) => (
              <TimelineRow
                key={span.project.id}
                span={span}
                range={range}
                todayPercent={todayPercent}
                statuses={statuses}
                healthOptions={healthOptions}
                people={people}
                onProjectOpen={onProjectOpen}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
