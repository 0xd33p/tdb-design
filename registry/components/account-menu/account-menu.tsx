import { Fragment, type ReactNode } from "react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getAccountInitials } from "./initials"

export type AccountMenuUser = {
  name: string
  email: string
  avatar: string
}

export type AccountMenuItem = {
  label: string
  icon?: ReactNode
  separatorBefore?: boolean
  onClick?: () => void
}

export function AccountMenuContent({
  user,
  items,
}: {
  user: AccountMenuUser
  items: AccountMenuItem[]
}) {
  const initials = getAccountInitials(user.name)
  return (
    <>
      <DropdownMenuGroup>
        <DropdownMenuLabel>
          <div className="flex items-center gap-2 text-left">
            <Avatar className="size-8">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="rounded-lg">{initials}</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{user.name}</span>
              <span className="truncate text-xs text-muted-foreground">
                {user.email}
              </span>
            </div>
          </div>
        </DropdownMenuLabel>
      </DropdownMenuGroup>
      {items.map((item) => (
        <Fragment key={item.label}>
          {item.separatorBefore ? <DropdownMenuSeparator /> : null}
          <DropdownMenuItem onClick={item.onClick}>
            {item.icon}
            {item.label}
          </DropdownMenuItem>
        </Fragment>
      ))}
    </>
  )
}

export function AccountMenu({
  user,
  items,
}: {
  user: AccountMenuUser
  items: AccountMenuItem[]
}) {
  const initials = getAccountInitials(user.name)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            aria-label={`${user.name} account menu`}
            className="rounded-full hover:bg-transparent focus-visible:bg-transparent aria-expanded:bg-transparent dark:hover:bg-transparent"
          />
        }
      >
        <Avatar>
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-56">
        <AccountMenuContent user={user} items={items} />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
