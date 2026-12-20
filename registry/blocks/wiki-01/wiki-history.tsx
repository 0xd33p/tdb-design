"use client"

import {
  CircleCheckIcon,
  CircleXIcon,
  ClockIcon,
} from "lucide-react"
import { useId } from "react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { WikiPerson, WikiRevisionRecord } from "./schema"
import { WikiRevisionStatusBadge } from "./wiki-badges"
import { findWikiPerson } from "./wiki-people"

type WikiHistoryProps = {
  revisions: WikiRevisionRecord[]
  people: WikiPerson[]
  currentUser: WikiPerson
}

export function WikiHistory({
  revisions,
  people,
  currentUser,
}: WikiHistoryProps) {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <h2 id={headingId} className="text-base font-semibold">
          History
        </h2>
        <span className="text-xs text-muted-foreground">
          {revisions.length === 1
            ? "1 revision"
            : `${revisions.length} revisions`}
        </span>
      </div>
      {revisions.length === 0 ? (
        <p className="text-sm text-muted-foreground">No revisions yet.</p>
      ) : (
        <ol className="flex flex-col" data-testid="wiki-revisions">
          {revisions.map((revision, index) => {
            const author = findWikiPerson(people, currentUser, revision.author)
            const statusIcon =
              revision.status === "applied" ? (
                <CircleCheckIcon className="size-4 text-success" />
              ) : revision.status === "pending" ? (
                <ClockIcon className="size-4 text-warning" />
              ) : (
                <CircleXIcon className="size-4 text-destructive" />
              )
            return (
              <li key={revision.id} className="flex gap-3">
                <div className="flex shrink-0 flex-col items-center">
                  <span className="flex size-5 items-center justify-center">
                    {statusIcon}
                  </span>
                  {index < revisions.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="w-px flex-1 bg-border"
                    />
                  ) : null}
                </div>
                <div
                  className={cn(
                    "flex min-w-0 flex-1 flex-col gap-1",
                    index < revisions.length - 1 && "pb-4",
                  )}
                >
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {author.name}
                    </span>{" "}
                    edited{" "}
                    <span className="text-foreground">
                      “{revision.reason}”
                    </span>{" "}
                    · <span>{revision.createdAt}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <WikiRevisionStatusBadge status={revision.status} />
                    {revision.conflict ? (
                      <Badge variant="outline">Conflict</Badge>
                    ) : null}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}
