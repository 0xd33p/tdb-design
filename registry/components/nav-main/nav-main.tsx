import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export type NavMainItem = {
  title: string
  url: string
  icon?: ReactNode
}

export type NavMainAction = {
  label: string
  icon?: ReactNode
  onClick?: () => void
}

export type NavMainProps = {
  items: NavMainItem[]
  createAction?: NavMainAction
  secondaryAction?: NavMainAction
}

export function NavMain({ items, createAction, secondaryAction }: NavMainProps) {
  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        {createAction ? (
          <SidebarMenu>
            <SidebarMenuItem className="flex items-center gap-2">
              <SidebarMenuButton
                tooltip={createAction.label}
                onClick={createAction.onClick}
                className="min-w-8 bg-primary text-primary-foreground duration-200 ease-linear hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground"
              >
                {createAction.icon}
                <span>{createAction.label}</span>
              </SidebarMenuButton>
              {secondaryAction ? (
                <Button
                  size="icon"
                  className="size-8 group-data-[collapsible=icon]:opacity-0"
                  variant="outline"
                  onClick={secondaryAction.onClick}
                >
                  {secondaryAction.icon}
                  <span className="sr-only">{secondaryAction.label}</span>
                </Button>
              ) : null}
            </SidebarMenuItem>
          </SidebarMenu>
        ) : null}
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                tooltip={item.title}
                render={<a href={item.url} />}
              >
                {item.icon}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
