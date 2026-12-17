import { Fragment, type ReactNode } from "react"
import { MoreHorizontalIcon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

export type NavDocumentsItem = {
  name: string
  url: string
  icon?: ReactNode
}

export type NavDocumentsAction = {
  label: string
  icon?: ReactNode
  destructive?: boolean
  separatorBefore?: boolean
  onClick?: () => void
}

export type NavDocumentsProps = {
  label: string
  items: NavDocumentsItem[]
  actions: NavDocumentsAction[]
  moreLabel: string
  onMore?: () => void
}

export function NavDocuments({
  label,
  items,
  actions,
  moreLabel,
  onMore,
}: NavDocumentsProps) {
  const { isMobile } = useSidebar()
  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton render={<a href={item.url} />}>
              {item.icon}
              <span>{item.name}</span>
            </SidebarMenuButton>
            {actions.length > 0 ? (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <SidebarMenuAction
                      showOnHover
                      className="aria-expanded:bg-muted"
                    />
                  }
                >
                  <MoreHorizontalIcon />
                  <span className="sr-only">{moreLabel}</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-24"
                  side={isMobile ? "bottom" : "right"}
                  align={isMobile ? "end" : "start"}
                >
                  {actions.map((action) => (
                    <Fragment key={action.label}>
                      {action.separatorBefore ? (
                        <DropdownMenuSeparator />
                      ) : null}
                      <DropdownMenuItem
                        variant={
                          action.destructive ? "destructive" : undefined
                        }
                        onClick={action.onClick}
                      >
                        {action.icon}
                        <span>{action.label}</span>
                      </DropdownMenuItem>
                    </Fragment>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : null}
          </SidebarMenuItem>
        ))}
        <SidebarMenuItem>
          <SidebarMenuButton
            className="text-sidebar-foreground/70"
            onClick={onMore}
          >
            <MoreHorizontalIcon className="text-sidebar-foreground/70" />
            <span>{moreLabel}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  )
}
