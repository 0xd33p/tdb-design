import { EllipsisVerticalIcon } from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  AccountMenuContent,
  type AccountMenuItem,
  type AccountMenuUser,
} from "@/registry/components/account-menu/account-menu"
import { getAccountInitials } from "@/registry/components/account-menu/initials"

export type NavUserProfile = AccountMenuUser
export type NavUserMenuItem = AccountMenuItem

export type NavUserProps = {
  user: NavUserProfile
  items: NavUserMenuItem[]
}

export function NavUser({ user, items }: NavUserProps) {
  const { isMobile } = useSidebar()
  const initials = getAccountInitials(user.name)
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton size="lg" className="aria-expanded:bg-muted" />
            }
          >
            <Avatar className="size-8 rounded-lg after:rounded-lg">
              <AvatarImage className="rounded-[inherit]" src={user.avatar} alt="" />
              <AvatarFallback className="rounded-lg">{initials}</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{user.name}</span>
              <span className="truncate text-xs text-foreground/70">
                {user.email}
              </span>
            </div>
            <EllipsisVerticalIcon className="ml-auto size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="min-w-56"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <AccountMenuContent user={user} items={items} />
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
