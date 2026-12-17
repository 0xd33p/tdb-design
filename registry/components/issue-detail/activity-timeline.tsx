"use client"

import { CircleDotIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  PriorityIcon,
  StatusIcon,
} from "@/registry/components/issue-metadata/issue-icons"
import { optionLabel } from "@/registry/components/issue-metadata/menu/option-label"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import type { IssueDetailActivityEvent } from "./types"

type IssueDetailActivityTimelineProps = {
  events: IssueDetailActivityEvent[]
  people: IssuePerson[]
  statuses: IssueOption[]
  priorities: IssueOption[]
  createdBy: string | null
  createdAt: string
}

function personName(people: IssuePerson[], id: string | null) {
  return people.find((person) => person.id === id)?.name ?? "Someone"
}

export function IssueDetailActivityTimeline({
  events,
  people,
  statuses,
  priorities,
  createdBy,
  createdAt,
}: IssueDetailActivityTimelineProps) {
  const timeline: IssueDetailActivityEvent[] =
    events.length > 0
      ? events
      : [{ id: "created", type: "created", actor: createdBy, createdAt }]

  return (
    <ol className="flex flex-col">
      {timeline.map((event, index) => (
        <li key={event.id} className="flex gap-3">
          <div className="flex shrink-0 flex-col items-center">
            <span className="flex size-5 items-center justify-center [&_svg]:size-4">
              {event.type === "priority" ? (
                <PriorityIcon value={event.priority} />
              ) : event.type === "status" ? (
                <StatusIcon value={event.to} />
              ) : (
                <CircleDotIcon className="text-foreground" />
              )}
            </span>
            {index < timeline.length - 1 ? (
              <span aria-hidden="true" className="w-px flex-1 bg-border" />
            ) : null}
          </div>
          <p
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "block h-auto min-h-5 min-w-0 flex-1 shrink select-text whitespace-normal rounded-none border-0 bg-transparent p-0 text-start font-normal text-muted-foreground shadow-none transition-none hover:bg-transparent active:translate-y-0 active:not-aria-[haspopup]:translate-y-0",
              index < timeline.length - 1 && "pb-4",
            )}
          >
            <span className="font-medium text-foreground">
              {personName(people, event.actor)}
            </span>{" "}
            {event.type === "priority" ? (
              <>
                set priority to{" "}
                <span className="text-foreground">
                  {optionLabel(priorities, event.priority, event.priority)}
                </span>
              </>
            ) : event.type === "status" ? (
              <>
                moved from{" "}
                <span className="text-foreground">
                  {optionLabel(statuses, event.from, event.from)}
                </span>{" "}
                to{" "}
                <span className="text-foreground">
                  {optionLabel(statuses, event.to, event.to)}
                </span>
              </>
            ) : (
              "created"
            )}{" "}
            <span aria-hidden="true">·</span>{" "}
            <span>{event.createdAt}</span>
          </p>
        </li>
      ))}
    </ol>
  )
}
