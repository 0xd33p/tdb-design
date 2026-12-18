"use client"

import { CircleAlertIcon, CircleCheckIcon, CircleXIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { optionLabel } from "@/registry/components/issue-metadata/menu/option-label"
import type { IssueOption } from "@/registry/components/issue-metadata/types"
import { projectProgress } from "./project-utils"
import type { ProjectIssue } from "./schema"

export function HealthIcon({
  value,
  className = "size-3.5",
}: {
  value: string
  className?: string
}) {
  if (value === "on-track") {
    return <CircleCheckIcon className={`${className} text-success`} />
  }
  if (value === "at-risk") {
    return <CircleAlertIcon className={`${className} text-warning`} />
  }
  if (value === "off-track") {
    return <CircleXIcon className={`${className} text-destructive`} />
  }
  return <CircleAlertIcon className={`${className} text-muted-foreground`} />
}

export function HealthBadge({
  health,
  healthOptions,
}: {
  health: string
  healthOptions: IssueOption[]
}) {
  return (
    <Badge variant="outline" className="gap-1 font-normal">
      <HealthIcon value={health} className="size-3" />
      {optionLabel(healthOptions, health, health)}
    </Badge>
  )
}

export function ProjectProgress({
  name,
  issues = [],
}: {
  name: string
  issues?: ProjectIssue[]
}) {
  const { total, completed, percent } = projectProgress(issues)

  return (
    <div
      data-slot="project-progress"
      className="flex flex-col gap-2 rounded-xl border border-border bg-muted/20 p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-medium">Progress</span>
        <span className="text-xs text-muted-foreground tabular-nums">
          {completed} of {total} issues
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Progress
          value={percent}
          aria-label={`${name} progress`}
          className="flex-1"
        />
        <span className="w-9 shrink-0 text-right text-xs font-medium text-muted-foreground tabular-nums">
          {percent}%
        </span>
      </div>
    </div>
  )
}
