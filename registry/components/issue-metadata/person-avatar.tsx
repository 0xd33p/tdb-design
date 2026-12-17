import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { PersonIcon } from "./issue-icons"
import { initials } from "./initials"
import type { IssuePerson } from "./types"

export function PersonAvatar({
  person,
  className = "size-4",
}: {
  person: IssuePerson
  className?: string
}) {
  return (
    <Avatar className={className} aria-hidden="true">
      <AvatarFallback className="text-foreground">
        <PersonIcon
          kind={person.kind}
          avatarUrl={person.avatarUrl}
          initials={initials(person.name)}
        />
      </AvatarFallback>
    </Avatar>
  )
}
