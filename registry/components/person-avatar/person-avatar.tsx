import { BotIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { initials } from "./initials"

export type PersonAvatarPerson = {
  name: string
  avatarUrl?: string
  kind?: "person" | "bot"
}

export type PersonAvatarVariant = "avatar" | "name" | "avatar-name"

export type PersonAvatarProps = {
  person: PersonAvatarPerson
  variant?: PersonAvatarVariant
  className?: string
  avatarClassName?: string
}

function AvatarMark({
  person,
  className,
}: {
  person: PersonAvatarPerson
  className?: string
}) {
  return (
    <Avatar className={className} aria-hidden="true">
      {person.avatarUrl ? (
        <AvatarImage src={person.avatarUrl} alt={person.name} />
      ) : null}
      <AvatarFallback className="text-foreground">
        {person.kind === "bot" ? (
          <BotIcon className="size-3.5" />
        ) : (
          <span className="text-[0.625rem] font-medium">
            {initials(person.name)}
          </span>
        )}
      </AvatarFallback>
    </Avatar>
  )
}

export function PersonAvatar({
  person,
  variant = "avatar",
  className,
  avatarClassName,
}: PersonAvatarProps) {
  if (variant === "name") {
    return <span className={cn("truncate", className)}>{person.name}</span>
  }
  if (variant === "avatar-name") {
    return (
      <span className={cn("flex min-w-0 items-center gap-1.5", className)}>
        <AvatarMark
          person={person}
          className={cn("size-4", avatarClassName)}
        />
        <span className="truncate">{person.name}</span>
      </span>
    )
  }
  return (
    <AvatarMark
      person={person}
      className={cn("size-4", className, avatarClassName)}
    />
  )
}
