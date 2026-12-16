import { LinkIcon, XIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type IssueLinksProps = {
  inputOpen: boolean
  value: string
  links: string[]
  onValueChange: (value: string) => void
  onAdd: () => void
  onRemove: (index: number) => void
}

export function IssueLinks({
  inputOpen,
  value,
  links,
  onValueChange,
  onAdd,
  onRemove,
}: IssueLinksProps) {
  return (
    <>
      {inputOpen ? (
        <div className="flex gap-2 px-5 pb-3">
          <Input
            aria-label="Link URL"
            placeholder="Paste a link..."
            autoComplete="off"
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                onAdd()
              }
            }}
            className="h-8"
          />
          <Button
            type="button"
            size="sm"
            disabled={value.trim().length === 0}
            onClick={onAdd}
          >
            Add
          </Button>
        </div>
      ) : null}

      {links.length > 0 ? (
        <div className="flex flex-wrap gap-2 px-5 pb-3">
          {links.map((link, index) => (
            <Badge
              key={`${link}-${index}`}
              variant="secondary"
              className="h-6 gap-1 pr-0.5"
            >
              <LinkIcon />
              <span className="max-w-48 truncate">{link}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className="size-4"
                aria-label={`Remove ${link}`}
                onClick={() => onRemove(index)}
              >
                <XIcon />
              </Button>
            </Badge>
          ))}
        </div>
      ) : null}
    </>
  )
}
