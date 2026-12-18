"use client"

import type { CSSProperties, ReactNode } from "react"

import { ScrollArea } from "@/components/ui/scroll-area"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

export type WorkspaceLayoutProps = {
  sidebar: ReactNode
  header: ReactNode
  children: ReactNode
  dialogs?: ReactNode
  scroll?: boolean
}

export function WorkspaceLayout({
  sidebar,
  header,
  children,
  dialogs,
  scroll = true,
}: WorkspaceLayoutProps) {
  return (
    <SidebarProvider
      className="md:h-svh md:overflow-hidden"
      style={
        {
          "--header-height": "calc(var(--spacing) * 12)",
        } as CSSProperties
      }
    >
      {sidebar}
      <SidebarInset
        className={
          scroll
            ? "border border-border md:min-h-0 md:overflow-hidden"
            : "h-svh overflow-hidden border border-border"
        }
      >
        {header}
        {scroll ? (
          <ScrollArea className="min-w-0 [&>[data-slot=scroll-area-viewport]]:overflow-x-hidden! md:min-h-0 md:flex-1">
            {children}
          </ScrollArea>
        ) : (
          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            {children}
          </div>
        )}
      </SidebarInset>
      {dialogs}
    </SidebarProvider>
  )
}
