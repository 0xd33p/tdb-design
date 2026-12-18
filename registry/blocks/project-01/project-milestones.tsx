"use client"

import { useId } from "react"
import { DiamondIcon } from "lucide-react"

import { Progress } from "@/components/ui/progress"
import { milestoneProgress, formatTargetDate } from "./project-utils"
import type { ProjectIssue, ProjectMilestone } from "./schema"

type ProjectMilestonesProps = {
  milestones: ProjectMilestone[]
  issues: ProjectIssue[]
}

export function ProjectMilestones({
  milestones,
  issues,
}: ProjectMilestonesProps) {
  const headingId = useId()

  if (milestones.length === 0) {
    return null
  }

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <h2 id={headingId} className="text-base font-semibold">
          Milestones
        </h2>
        <span className="text-xs text-muted-foreground tabular-nums">
          {milestones.length}
        </span>
      </div>
      <ul className="flex flex-col gap-2">
        {milestones.map((milestone) => {
          const targetDate = formatTargetDate(milestone.targetDate)
          const { total, completed, percent } = milestoneProgress(
            issues,
            milestone.id,
          )
          return (
            <li
              key={milestone.id}
              data-slot="project-milestone"
              className="flex flex-col gap-2 rounded-xl border border-border bg-card p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 flex-col gap-0.5">
                <div className="flex min-w-0 items-center gap-2">
                  <DiamondIcon className="size-4 shrink-0 text-warning" />
                  <span className="truncate text-sm font-medium">
                    {milestone.name}
                  </span>
                  {targetDate ? (
                    <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                      {targetDate}
                    </span>
                  ) : null}
                </div>
                {milestone.description ? (
                  <p className="line-clamp-1 pl-6 text-xs text-muted-foreground">
                    {milestone.description}
                  </p>
                ) : null}
              </div>
              <div className="flex items-center gap-2 sm:w-40">
                <Progress
                  value={percent}
                  aria-label={`${milestone.name} progress: ${completed} of ${total} issues`}
                  className="flex-1"
                />
                <span className="w-9 shrink-0 text-right text-xs text-muted-foreground tabular-nums">
                  {percent}%
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
