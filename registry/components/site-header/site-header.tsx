import type { ReactNode } from "react"

import { SidebarTrigger } from "@/components/ui/sidebar"
import {
  AccountMenu,
  type AccountMenuItem,
  type AccountMenuUser,
} from "@/registry/components/account-menu/account-menu"

export type SiteHeaderProps = {
  breadcrumb?: ReactNode
  user?: AccountMenuUser
  userMenu?: AccountMenuItem[]
}

export function SiteHeader({
  breadcrumb,
  user,
  userMenu = [],
}: SiteHeaderProps) {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <div className="min-w-0 flex-1 overflow-hidden [&_[data-slot=breadcrumb-item]:last-child]:min-w-0 [&_[data-slot=breadcrumb-list]]:flex-nowrap [&_[data-slot=breadcrumb-page]]:truncate">
          {breadcrumb}
        </div>
        {user ? (
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <AccountMenu user={user} items={userMenu} />
          </div>
        ) : null}
      </div>
    </header>
  )
}
