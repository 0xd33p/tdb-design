import { SparklesIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { initials } from "../initials"
import type { CreateIssueDialogPerson } from "../types"

type IssueSuggestionsProps = {
  suggestions: CreateIssueDialogPerson[]
  assignee: string | null
  onAssign: (id: string) => void
}

export function IssueSuggestions({
  suggestions,
  assignee,
  onAssign,
}: IssueSuggestionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 px-5 pb-3 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <SparklesIcon className="size-3.5" />
        Quick suggestions
      </span>
      {suggestions.map((person) => (
        <Button
          key={person.id}
          type="button"
          variant="ghost"
          size="xs"
          className="rounded-full"
          aria-pressed={assignee === person.id}
          onClick={() => onAssign(person.id)}
        >
          <Avatar size="sm" aria-hidden="true">
            {person.avatarUrl ? (
              <AvatarImage src={person.avatarUrl} alt="" />
            ) : null}
            <AvatarFallback className="text-foreground">
              {initials(person.name)}
            </AvatarFallback>
          </Avatar>
          {person.name}
        </Button>
      ))}
    </div>
  )
}
