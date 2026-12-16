import { LinkIcon, XIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { IssueLink } from "../types"

type IssueLinksProps = {
  links: IssueLink[]
  onRemove: (index: number) => void
}

export function IssueLinks({ links, onRemove }: IssueLinksProps) {
  if (links.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-2 px-5 pb-3">
      {links.map((link, index) => {
        const label = link.title || link.url
        return (
          <Badge
            key={`${link.url}-${index}`}
            variant="secondary"
            className="h-6 gap-1 pr-0.5"
          >
            <LinkIcon />
            <span className="max-w-48 truncate" title={link.url}>
              {label}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              className="size-4"
              aria-label={`Remove ${label}`}
              onClick={() => onRemove(index)}
            >
              <XIcon />
            </Button>
          </Badge>
        )
      })}
    </div>
  )
}
