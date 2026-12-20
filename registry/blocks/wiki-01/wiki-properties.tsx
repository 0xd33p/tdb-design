"use client"

import { useId } from "react"

import { Badge } from "@/components/ui/badge"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import type { WikiPageRecord, WikiPerson } from "./schema"
import {
  WikiScopeBadge,
  WikiSourceKindBadge,
  WikiTypeBadge,
} from "./wiki-badges"
import { findWikiPerson } from "./wiki-people"

type WikiPropertiesProps = {
  page: WikiPageRecord
  people: WikiPerson[]
  currentUser: WikiPerson
}

export function WikiProperties({
  page,
  people,
  currentUser,
}: WikiPropertiesProps) {
  const propertiesId = useId()
  const sourcesId = useId()
  const backlinksId = useId()
  const createdBy = findWikiPerson(people, currentUser, page.createdBy)

  return (
    <aside
      aria-label="Wiki page properties"
      className="flex w-full flex-col gap-6 lg:w-48"
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <WikiTypeBadge type={page.type} />
        <WikiScopeBadge scope={page.scope} />
        {page.hasPending ? (
          <Badge variant="outline">Waiting for review</Badge>
        ) : null}
      </div>

      <section
        aria-labelledby={propertiesId}
        className="flex flex-col gap-2"
      >
        <h2
          id={propertiesId}
          className="px-1 text-xs font-medium text-muted-foreground"
        >
          Properties
        </h2>
        <dl className="flex flex-col gap-2 px-1 text-sm">
          <div className="flex flex-col gap-0.5">
            <dt className="text-xs text-muted-foreground">Updated</dt>
            <dd className="text-foreground">{page.updatedAt}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="text-xs text-muted-foreground">Created by</dt>
            <dd className="text-foreground">
              <PersonAvatar
                person={createdBy}
                variant="avatar-name"
                className="text-sm"
              />
            </dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="text-xs text-muted-foreground">Slug</dt>
            <dd className="truncate font-mono text-xs text-muted-foreground">
              /{page.slug}
            </dd>
          </div>
          {(page.openIssueCount ?? 0) > 0 ? (
            <div className="flex flex-col gap-0.5">
              <dt className="text-xs text-muted-foreground">Health</dt>
              <dd>
                <Badge variant="destructive">
                  {page.openIssueCount === 1
                    ? "1 open issue"
                    : `${page.openIssueCount} open issues`}
                </Badge>
              </dd>
            </div>
          ) : null}
        </dl>
      </section>

      <section aria-labelledby={sourcesId} className="flex flex-col gap-2">
        <h2
          id={sourcesId}
          className="px-1 text-xs font-medium text-muted-foreground"
        >
          Sources
        </h2>
        {page.sources.length === 0 ? (
          <p className="px-1 text-sm text-muted-foreground">
            No source is cited yet.
          </p>
        ) : (
          <ol className="flex flex-col gap-2 px-1 text-sm">
            {page.sources.map((source, index) => (
              <li key={source.id} className="flex items-start gap-2">
                <span className="pt-0.5 text-xs text-muted-foreground">
                  [{index + 1}]
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="text-foreground">{source.title}</span>
                  <WikiSourceKindBadge kind={source.kind} />
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section aria-labelledby={backlinksId} className="flex flex-col gap-2">
        <h2
          id={backlinksId}
          className="px-1 text-xs font-medium text-muted-foreground"
        >
          Linked from
        </h2>
        {page.backlinks.length === 0 ? (
          <p className="px-1 text-sm text-muted-foreground">
            No page links here yet.
          </p>
        ) : (
          <ul className="flex flex-col gap-1 px-1 text-sm">
            {page.backlinks.map((link) => (
              <li key={link.id} className="text-foreground">
                {link.title}
              </li>
            ))}
          </ul>
        )}
      </section>
    </aside>
  )
}
