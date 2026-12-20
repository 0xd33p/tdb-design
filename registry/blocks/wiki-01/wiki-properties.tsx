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
import { formatWikiLabel, useWikiLabels } from "./wiki-labels"
import { findWikiPerson } from "./wiki-people"

type WikiPropertiesProps = {
  page: WikiPageRecord
  people: WikiPerson[]
  currentUser: WikiPerson
  onOpenPage?: (slug: string) => void
  onOpenSource?: (sourceId: string) => void
}

export function WikiProperties({
  page,
  people,
  currentUser,
  onOpenPage,
  onOpenSource,
}: WikiPropertiesProps) {
  const labels = useWikiLabels()
  const propertiesId = useId()
  const sourcesId = useId()
  const backlinksId = useId()
  const createdBy = findWikiPerson(
    people,
    currentUser,
    page.createdBy,
    labels.common.someone,
  )

  return (
    <aside
      aria-label={labels.properties.ariaLabel}
      className="flex w-full flex-col gap-6 lg:w-48"
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <WikiTypeBadge type={page.type} />
        <WikiScopeBadge scope={page.scope} />
        {page.hasPending ? (
          <Badge variant="outline">{labels.common.waitingForReview}</Badge>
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
          {labels.properties.heading}
        </h2>
        <dl className="flex flex-col gap-2 px-1 text-sm">
          <div className="flex flex-col gap-0.5">
            <dt className="text-xs text-muted-foreground">
              {labels.properties.updated}
            </dt>
            <dd className="text-foreground">{page.updatedAt}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="text-xs text-muted-foreground">
              {labels.properties.createdBy}
            </dt>
            <dd className="text-foreground">
              <PersonAvatar
                person={createdBy}
                variant="avatar-name"
                className="text-sm"
              />
            </dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="text-xs text-muted-foreground">
              {labels.properties.slug}
            </dt>
            <dd className="truncate font-mono text-xs text-muted-foreground">
              /{page.slug}
            </dd>
          </div>
          {(page.openIssueCount ?? 0) > 0 ? (
            <div className="flex flex-col gap-0.5">
              <dt className="text-xs text-muted-foreground">
                {labels.properties.health}
              </dt>
              <dd>
                <Badge variant="destructive">
                  {page.openIssueCount === 1
                    ? labels.properties.openIssueOne
                    : formatWikiLabel(labels.properties.openIssueMany, {
                        count: page.openIssueCount ?? 0,
                      })}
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
          {labels.properties.sources}
        </h2>
        {page.sources.length === 0 ? (
          <p className="px-1 text-sm text-muted-foreground">
            {labels.properties.noSources}
          </p>
        ) : (
          <ol className="flex flex-col gap-2 px-1 text-sm">
            {page.sources.map((source, index) => (
              <li key={source.id} className="flex items-start gap-2">
                <span className="pt-0.5 text-xs text-muted-foreground">
                  [{index + 1}]
                </span>
                <span className="flex min-w-0 flex-col items-start gap-1">
                  <a
                    href={`/wiki/sources/${source.id}`}
                    className="text-foreground hover:underline"
                    onClick={(event) => {
                      if (onOpenSource) {
                        event.preventDefault()
                        onOpenSource(source.id)
                      }
                    }}
                  >
                    {source.title}
                  </a>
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
          {labels.properties.linkedFrom}
        </h2>
        {page.backlinks.length === 0 ? (
          <p className="px-1 text-sm text-muted-foreground">
            {labels.properties.noBacklinks}
          </p>
        ) : (
          <ul className="flex flex-col gap-1 px-1 text-sm">
            {page.backlinks.map((link) => (
              <li key={link.id} className="text-foreground">
                <a
                  href={`/wiki/${link.slug}`}
                  className="hover:underline"
                  onClick={(event) => {
                    if (onOpenPage) {
                      event.preventDefault()
                      onOpenPage(link.slug)
                    }
                  }}
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </aside>
  )
}
